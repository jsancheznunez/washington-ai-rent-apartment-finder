import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import agentsData from "./generated/agents.json";
import { ApiError, getPasscode, routeQuestion, setPasscode, streamChat, type Turn } from "./api";
import { SEARCH, TEAM, type Agent, type Message, type PanelStep } from "./types";
import Search from "./Search";

const agents = (agentsData as { agents: Agent[] }).agents;
const byName = new Map(agents.map((a) => [a.name, a]));
const ORCHESTRATOR = "expert-orchestrator";
const STORAGE_KEY = "dc-experts-chats-v1";

const MODEL_LABEL: Record<string, string> = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };

/** Remove failed answers (and the question that got no answer) so they aren't kept in history. */
function withoutErrors(msgs: Message[]): Message[] {
  const out: Message[] = [];
  for (const m of msgs) {
    if (m.role === "assistant" && m.error && !m.content) {
      if (out[out.length - 1]?.role === "user") out.pop();
      continue;
    }
    out.push(m.error ? { ...m, error: undefined } : m);
  }
  return out;
}

function loadChats(): Record<string, Message[]> {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    // Drop half-finished answers and old error messages from a previous visit.
    for (const k of Object.keys(raw)) raw[k] = withoutErrors(raw[k] as Message[]).filter((m) => !m.pending);
    return raw;
  } catch {
    return {};
  }
}

/** Conversation turns to send to the API: completed messages only. */
function toTurns(msgs: Message[]): Turn[] {
  return msgs.filter((m) => !m.pending && !m.error && m.content).map((m) => ({ role: m.role, content: m.content }));
}

function Markdown({ text }: { text: string }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
    </div>
  );
}

function Avatar({ agent, team }: { agent?: Agent; team?: boolean }) {
  const label = team ? "★" : (agent?.firstName[0] ?? "?");
  return <span className={`avatar ${team ? "team" : `m-${agent?.model}`}`}>{label}</span>;
}

function ModelBadge({ model }: { model: string }) {
  return <span className={`badge m-${model}`}>{MODEL_LABEL[model] ?? model}</span>;
}

export default function App() {
  const [selected, setSelected] = useState<string>(SEARCH);
  const [chats, setChats] = useState<Record<string, Message[]>>(loadChats);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const [showInfo, setShowInfo] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [passcode, setPass] = useState(getPasscode);
  const [needPasscode, setNeedPasscode] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const messages = chats[selected] ?? [];
  const agent = selected === TEAM ? undefined : byName.get(selected);

  useEffect(() => {
    // Errors are shown now but never saved, so a fixed problem doesn't reappear after a reload.
    const saved = Object.fromEntries(Object.entries(chats).map(([k, v]) => [k, withoutErrors(v)]));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [chats]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = agents.filter(
      (a) =>
        !q ||
        [a.name, a.firstName, a.title, a.voice, a.job, a.group].some((s) => s.toLowerCase().includes(q)),
    );
    const out = new Map<string, Agent[]>();
    for (const a of list) out.set(a.group, [...(out.get(a.group) ?? []), a]);
    return [...out.entries()];
  }, [filter]);

  /** Update the last message of a conversation. */
  function patchLast(key: string, fn: (m: Message) => Message) {
    setChats((c) => {
      const list = [...(c[key] ?? [])];
      list[list.length - 1] = fn(list[list.length - 1]);
      return { ...c, [key]: list };
    });
  }

  function handleError(key: string, err: unknown) {
    if ((err as Error)?.name === "AbortError") {
      patchLast(key, (m) => ({ ...m, pending: false, error: m.content ? undefined : "Stopped." }));
      return;
    }
    if (err instanceof ApiError && err.status === 401) setNeedPasscode(true);
    patchLast(key, (m) => ({ ...m, pending: false, error: err instanceof Error ? err.message : String(err) }));
  }

  async function askAgent(key: string, history: Turn[], signal: AbortSignal) {
    const { servedBy } = await streamChat(
      { agent: key, messages: history },
      (chunk) => patchLast(key, (m) => ({ ...m, content: m.content + chunk })),
      signal,
    );
    patchLast(key, (m) => ({ ...m, pending: false, servedBy }));
  }

  async function askTeam(question: string, history: Turn[], signal: AbortSignal) {
    const key = TEAM;
    const plan = await routeQuestion(question, history.slice(0, -1), signal);
    const panel: PanelStep[] = plan.experts.map((e) => ({ ...e, answer: "", status: "pending" }));
    patchLast(key, (m) => ({ ...m, routing: plan.reason, panel }));

    const setStep = (i: number, fn: (s: PanelStep) => PanelStep) =>
      patchLast(key, (m) => ({ ...m, panel: m.panel?.map((s, j) => (j === i ? fn(s) : s)) }));

    // Experts answer in parallel; each call is its own short function invocation.
    const results = await Promise.all(
      panel.map(async (step, i) => {
        setStep(i, (s) => ({ ...s, status: "streaming" }));
        let answer = "";
        try {
          await streamChat(
            { agent: step.name, messages: [{ role: "user", content: step.question }] },
            (chunk) => {
              answer += chunk;
              setStep(i, (s) => ({ ...s, answer: s.answer + chunk }));
            },
            signal,
          );
          setStep(i, (s) => ({ ...s, status: "done" }));
          return { name: step.name, question: step.question, answer };
        } catch (err) {
          if ((err as Error)?.name === "AbortError") throw err;
          const msg = err instanceof Error ? err.message : String(err);
          setStep(i, (s) => ({ ...s, status: "error", answer: s.answer || msg }));
          return { name: step.name, question: step.question, answer: `(No answer: ${msg})` };
        }
      }),
    );

    const { servedBy } = await streamChat(
      { agent: ORCHESTRATOR, messages: history, mode: "synthesize", panel: results },
      (chunk) => patchLast(key, (m) => ({ ...m, content: m.content + chunk })),
      signal,
    );
    patchLast(key, (m) => ({ ...m, pending: false, servedBy }));
  }

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    const key = selected;
    const prior = chats[key] ?? [];
    const history = [...toTurns(prior), { role: "user" as const, content: text }];
    setChats((c) => ({
      ...c,
      [key]: [
        ...prior,
        { role: "user", content: text },
        { role: "assistant", content: "", agent: key === TEAM ? ORCHESTRATOR : key, pending: true },
      ],
    }));
    setInput("");
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      if (key === TEAM) await askTeam(text, history, controller.signal);
      else await askAgent(key, history, controller.signal);
    } catch (err) {
      handleError(key, err);
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function select(key: string) {
    if (busy) return;
    setSelected(key);
    setShowInfo(false);
    setSidebarOpen(false);
  }

  const passcodeBox = (
    <>
      {needPasscode && (
          <section className="passcode">
            <span>This site is protected. Enter the passcode:</span>
            <input type="password" value={passcode} onChange={(e) => setPass(e.target.value)} />
            <button
              onClick={() => {
                setPasscode(passcode);
                setNeedPasscode(false);
              }}
            >
              Save
            </button>
          </section>
        )}
    </>
  );

  const header = agent ? (
    <>
      <Avatar agent={agent} />
      <div className="who">
        <div className="who-name">
          {agent.firstName} <span className="muted">· {agent.title}</span> <ModelBadge model={agent.model} />
        </div>
        <div className="who-sub">{agent.voice}</div>
      </div>
    </>
  ) : (
    <>
      <Avatar team />
      <div className="who">
        <div className="who-name">
          Ask the whole team <span className="muted">· routed by {byName.get(ORCHESTRATOR)?.firstName ?? "the orchestrator"}</span>
        </div>
        <div className="who-sub">The orchestrator picks up to 4 experts, they answer in parallel, and it merges their answers.</div>
      </div>
    </>
  );

  return (
    <div className={`app ${sidebarOpen ? "sidebar-open" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-title">DC Apartment Finder</div>
          <div className="brand-sub">Search DC rentals · ask {agents.length} experts</div>
        </div>
        <input
          className="search"
          placeholder="Search name, role, voice…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Search agents"
        />
        <nav className="agent-list">
          <button className={`agent-item ${selected === SEARCH ? "active" : ""}`} onClick={() => select(SEARCH)}>
            <span className="avatar search-icon">⌕</span>
            <span className="agent-text">
              <span className="agent-name">Search apartments</span>
              <span className="agent-voice">Active DC rental listings</span>
            </span>
          </button>
          <button className={`agent-item ${selected === TEAM ? "active" : ""}`} onClick={() => select(TEAM)}>
            <Avatar team />
            <span className="agent-text">
              <span className="agent-name">Ask the whole team</span>
              <span className="agent-voice">Routed through the orchestrator</span>
            </span>
          </button>
          {groups.map(([group, list]) => (
            <div key={group}>
              <div className="group-label">{group}</div>
              {list.map((a) => (
                <button
                  key={a.name}
                  className={`agent-item ${selected === a.name ? "active" : ""}`}
                  onClick={() => select(a.name)}
                  title={a.job}
                >
                  <Avatar agent={a} />
                  <span className="agent-text">
                    <span className="agent-name">
                      {a.firstName} <span className="muted">· {a.title}</span>
                    </span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                  <ModelBadge model={a.model} />
                </button>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      {selected === SEARCH ? (
        <Search
          onMenu={() => setSidebarOpen((o) => !o)}
          onNeedPasscode={() => setNeedPasscode(true)}
          passcodePrompt={passcodeBox}
          onAsk={(text) => {
            setSelected(TEAM);
            setInput(text);
            setShowInfo(false);
          }}
        />
      ) : (
      <main className="chat">
        <header className="chat-header">
          <button className="icon-btn menu" onClick={() => setSidebarOpen((o) => !o)} aria-label="Show agents">
            ☰
          </button>
          {header}
          <div className="header-actions">
            {agent && (
              <button className="text-btn" onClick={() => setShowInfo((s) => !s)}>
                {showInfo ? "Hide profile" : "Profile"}
              </button>
            )}
            <button
              className="text-btn"
              disabled={busy || messages.length === 0}
              onClick={() => setChats((c) => ({ ...c, [selected]: [] }))}
            >
              Clear
            </button>
          </div>
        </header>

        {agent && showInfo && (
          <section className="profile">
            <p>
              <strong>Job:</strong> {agent.job}
            </p>
            <p>
              <strong>Voice:</strong> {agent.voice}
            </p>
            <p>
              <strong>Working style:</strong> {agent.workingStyle}
            </p>
            <p>
              <strong>Brain:</strong> {MODEL_LABEL[agent.model] ?? agent.model} (<code>{agent.modelId}</code>)
            </p>
            <p>
              <strong>Skills:</strong> {agent.skills.map((s) => <code key={s}>{s}</code>)}
            </p>
            <p>
              <strong>Knowledge folder:</strong> {agent.knowledgeFiles.length} file
              {agent.knowledgeFiles.length === 1 ? "" : "s"} ({agent.knowledgeFiles.map((f) => <code key={f}>{f}</code>)})
            </p>
          </section>
        )}

        {passcodeBox}

        <div className="messages">
          {messages.length === 0 && (
            <div className="empty">
              {agent ? (
                <>
                  <h2>Hi, I'm {agent.firstName}.</h2>
                  <p>{agent.job}</p>
                </>
              ) : (
                <>
                  <h2>Ask the whole team</h2>
                  <p>Ask any question about renting in DC or building the apartment finder. The right experts will answer together.</p>
                  <p className="muted">Try: “Is a $150 application fee allowed in DC, and how should our app flag it?”</p>
                </>
              )}
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`msg ${m.role}`}>
              {m.role === "assistant" && <Avatar agent={byName.get(m.agent ?? "")} team={selected === TEAM} />}
              <div className="bubble">
                {m.routing && (
                  <div className="routing">
                    <strong>{byName.get(ORCHESTRATOR)?.firstName} brought in:</strong> {m.routing}
                  </div>
                )}
                {m.panel?.map((s) => {
                  const a = byName.get(s.name);
                  return (
                    <details key={s.name} className={`panel-step ${s.status}`}>
                      <summary>
                        <span className={`dot ${s.status}`} />
                        {a?.firstName ?? s.name} <span className="muted">· {a?.title}</span>
                        <span className="step-status">
                          {s.status === "pending" ? "waiting" : s.status === "streaming" ? "answering…" : s.status === "error" ? "failed" : "done"}
                        </span>
                      </summary>
                      <div className="step-q">
                        <em>Asked:</em> {s.question}
                      </div>
                      <Markdown text={s.answer || "…"} />
                    </details>
                  );
                })}
                {m.pending && !m.content && (
                  <div className="thinking">
                    {selected === TEAM
                      ? m.panel
                        ? m.panel.every((s) => s.status === "done" || s.status === "error")
                          ? "Combining the answers…"
                          : "Experts are answering…"
                        : "Choosing experts…"
                      : "Thinking…"}
                  </div>
                )}
                {m.content && (m.role === "user" ? <p className="plain">{m.content}</p> : <Markdown text={m.content} />)}
                {m.error && <div className="error">{m.error}</div>}
                {m.servedBy && byName.get(m.agent ?? "")?.modelId !== m.servedBy && (
                  <div className="muted small">Answered by fallback model {m.servedBy}</div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            placeholder={agent ? `Message ${agent.firstName}…` : "Ask the whole team…"}
            rows={2}
            aria-label="Message"
          />
          {busy ? (
            <button type="button" className="send stop" onClick={() => abortRef.current?.abort()}>
              Stop
            </button>
          ) : (
            <button type="submit" className="send" disabled={!input.trim()}>
              Send
            </button>
          )}
        </form>
        <div className="footnote">
          Legal information, not legal advice. Verify figures before relying on them. Chats are stored only in this browser.
        </div>
      </main>
      )}
    </div>
  );
}
