---
name: agent-skill-authoring
description: "Create or improve Claude Code project subagents (.claude/agents/*.md) and skills (.claude/skills/<name>/SKILL.md) for this project, following the official file formats, naming rules and the team's conventions, and keep CLAUDE.md and docs/expert-roster.md in sync. Use when adding, changing, merging or retiring an agent or skill."
---

# Agent & Skill Authoring

## Subagent file — `.claude/agents/<name>.md`

```markdown
---
name: kebab-case-name            # required, unique, no ":" , ≤ 256 chars
description: When to delegate…   # required; start with the job, include trigger phrases
tools: Read, Grep, Glob          # optional; comma list; omit = inherit all
model: inherit                   # sonnet | opus | haiku | fable | full id | inherit
color: blue                      # red blue green yellow purple orange pink cyan
skills:                          # optional; full skill content is preloaded
  - some-skill
---

System prompt body (the agent's instructions).
```

Other valid fields: `disallowedTools`, `permissionMode`, `maxTurns`, `mcpServers`, `hooks`, `memory` (user|project|local), `background`, `effort`, `isolation: worktree`, `initialPrompt`. Field names are camelCase; unknown fields are silently ignored.

## Skill file — `.claude/skills/<name>/SKILL.md`

```markdown
---
name: kebab-case-name
description: What it does + when to use it (key use first; description + when_to_use ≤ 1,536 chars)
---

Instructions…
```

Optional fields: `when_to_use`, `argument-hint`, `arguments`, `allowed-tools`, `disallowed-tools`, `disable-model-invocation` (true blocks preloading into agents — don't use it for team skills), `user-invocable`, `model`, `effort`, `context: fork`, `agent`, `paths`. Keep SKILL.md under 500 lines; put long references in sibling files and link them. `$ARGUMENTS`, `$0`, `${CLAUDE_SKILL_DIR}`, `${CLAUDE_PROJECT_DIR}` are substituted.

## Team conventions

1. **One job per agent.** Description starts with the role's one-line job, then "Use when…".
2. **Body sections:** Role · Mission · How you work · Skills you apply · Output format · Boundaries · Hand-offs.
3. **Advisors are read-only** (`Read, Grep, Glob, WebSearch, WebFetch, Skill`) unless they truly need Bash/Write.
4. **Shared knowledge goes in skills**, not copied into agent bodies. One skill, many agents.
5. Every agent that produces facts lists `source-grounding`; every agent touching search, places, renters or landlords lists `fair-housing-guardrails`.
6. Skills cite `docs/` files instead of duplicating large research.
7. **Brain:** set `model:` by the rubric in `docs/agent-brains.md` — `opus` for deep strategy, legal or finance judgment; `sonnet` for most specialist work; `haiku` for fast, simple table/template work.
8. **Personality:** a unique first name (check `docs/agent-brains.md`), a one-line voice and a one-line working style, in a `## Who you are` section placed before `## Expertise`.
9. **Knowledge folder:** create `knowledge/<agent-name>/README.md` (what belongs there, how to add documents, what doesn't belong) and add a `## Your knowledge folder — read it first` section telling the agent to Glob and read it before every answer. Copy the wording from an existing agent.

## Procedure

1. Read `CLAUDE.md`, `docs/expert-roster.md`, and the existing agents/skills to avoid duplicates (`grep -l` by keyword).
2. Decide: new agent, new skill, or improve existing? Prefer improving or adding a skill over adding an agent.
3. Write/modify the file(s).
4. Wire skills: add the skill name to each agent's `skills:` list that should use it.
5. Validate: frontmatter starts on line 1; `name` unique; every skill listed in any agent exists in `.claude/skills/`; YAML parses.
6. Update the agent/skill tables in `CLAUDE.md`, the skills matrix in `docs/expert-roster.md`, and the table in `docs/agent-brains.md`.
7. Summarize what changed and why.

## Validation one-liner

```bash
for f in .claude/agents/*.md; do awk '/^skills:/{f=1;next} f&&/^  - /{print $2} f&&!/^  - /{f=0}' "$f"; done | sort -u | while read s; do [ -f ".claude/skills/$s/SKILL.md" ] || echo "MISSING skill: $s"; done
```

---
*Shared skill S27. Used by: agent-builder, ai-architect, prompt-designer.*
