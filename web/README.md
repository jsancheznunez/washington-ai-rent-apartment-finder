# DC Apartment Finder — Listing Search + Expert Chat (web app)

A React web app that searches active Washington, DC rental listings and lets you ask the 29 agents in this repository about them.

- **Search apartments** (the start page): choose a center point (U.S. Capitol, Union Station, Navy Yard and others, or anywhere in DC), a radius, bedrooms, maximum rent, minimum bathrooms, property type, quadrant (NE, NW, SE, SW; read from the address, so changing it uses no extra RentCast requests) and how recently it was listed. Results come from the [RentCast API](https://developers.rentcast.io) and can be sorted by distance, rent, $/sq ft or newest. Each card shows rent, beds/baths, size, $/sq ft, address, straight-line distance, listing dates and the listing agent or office.
  - **Ask the team about this one** opens "Ask the whole team" with the listing's facts filled in (true cost, deal check, rent control, scam signs, tour questions). Nothing is sent until you press Send.
  - A listing whose rent is more than 30% below the median of similar results in the same search gets a scam-check warning.
  - DC only: results outside DC (a radius near the city line can reach Maryland or Virginia) are removed.
  - **Apartment details** (on each card) opens a panel with:
    - **Find the ad:** links that search the address on Zillow, Apartments.com and Google, for photos, description, amenities and fees. Free.
    - **Load building facts:** the building's public property record from RentCast: year built, number of units, floors, zoning, heating/cooling, parking, HOA fee, last sale, tax assessment, property tax, owner type and whether the owner lives there. One RentCast request per building; identical lookups are cached for 7 days. Owner names and mailing addresses are never shown. Once loaded, the facts are included when you click **Ask the team about this one**, which helps the team estimate rent control.
  - RentCast gives no link to the original ad, so cards link to a map and, when available, the agent's website.

- **Sidebar:** every agent with its first name, title, voice (personality) and brain (Opus, Sonnet or Haiku), grouped like `docs/expert-roster.md`, with a search box.
- **Chat window:** one conversation per agent, with Markdown answers. Chats are saved in your browser only. **Profile** shows the agent's job, working style, model, skills and knowledge files.
- **Ask the whole team:** the question goes to the orchestrator (Morgan, `expert-orchestrator`). It picks up to 4 experts and writes each a focused question. The experts answer in parallel (each answer can be expanded), then Morgan merges them into one answer.

## How it works

```
Browser (React, no API key)
   │  POST /api/chat   { agent, messages }          -> streamed answer
   │  POST /api/route  { question }                 -> which experts to ask
   │  GET  /api/listings?near=capitol&beds=1&maxRent=2000  -> DC rental listings  ── reads RENTCAST_API_KEY ──► RentCast API
   ▼
Netlify Functions (web/netlify/functions)  ── reads ANTHROPIC_API_KEY ──►  Claude API
```

- **Built from this repo at build time.** `scripts/build-agents.mjs` reads `.claude/agents/*.md`, the skills each agent preloads (`.claude/skills/<skill>/SKILL.md`) and every text file in `knowledge/<agent-name>/`. It writes two files:
  - `src/generated/agents.json`: public metadata only (name, personality, model, skills, knowledge file names). This goes to the browser.
  - `netlify/generated/prompts.json`: each agent's full system prompt, made of its definition, its skills and its knowledge folder. Only the functions use this file, and it never reaches the browser.
  - Both files are regenerated on every build and are not committed. To change an agent, edit its `.md` file or drop documents into its knowledge folder, then redeploy.
- **Brains:** `opus` → `claude-opus-5-5`, `sonnet` → `claude-sonnet-5-5`, `haiku` → `claude-haiku-5-5`, as set by each agent's `model:` line.
- **Fallbacks:** Opus and Sonnet calls use the API's server-side fallback. If a model declines a request for safety reasons, the API retries it on Anthropic's recommended fallback model, and the chat notes which model answered. Haiku has no fallback.
- **No tools in the web chat.** Agents cannot browse, query open data or delegate here. Their prompt tells them so, and they say what they would check instead of inventing it.
- **Your API key stays on the server.** Only the Netlify Functions read `ANTHROPIC_API_KEY` (`netlify/lib/claude.mts`). The browser bundle contains no key and no prompts.

## Deploy to Netlify (step by step)

1. **Get an Anthropic API key.** Sign in at <https://console.anthropic.com>, go to **API Keys**, click **Create Key** and copy it. Set a monthly spend limit under **Billing → Limits**.
2. **Push this repository to GitHub.** It is already there if you are reading this on GitHub.
3. **Create the site.** In Netlify, go to **Add new project → Import an existing project → GitHub** and pick this repository.
4. **Leave the build settings alone.** Netlify reads `netlify.toml` at the repo root: base directory `web`, build command `npm run build`, publish directory `dist`, functions in `web/netlify/functions`, Node 22. You don't need to type anything.
5. **Add the API key.** Before the first deploy (or afterwards, under **Project configuration → Environment variables**), add:
   - `ANTHROPIC_API_KEY` = your key. Set its scope to **Functions** at least, and mark it **secret** if offered.
   - `RENTCAST_API_KEY` = your RentCast key, for the listing search. Create a RentCast account at <https://www.rentcast.io> and generate a key in its API dashboard (check their current plans; the free tier has a small monthly request allowance). Tick **Contains secret values** and leave **Local development** empty. Without this key the search page shows a setup message; the expert chat still works.
   - *(Recommended)* `SITE_PASSWORD` = a password for the **whole site**. The browser shows a sign-in box before any page loads (type any username unless you also set `SITE_USERNAME`). This works on the free Netlify plan; it runs in `netlify/edge-functions/site-password.ts`. Remove the variable and redeploy to turn it off.
   - *(Optional)* `SITE_USERNAME` = a required username for that sign-in box.
   - *(Optional)* `APP_PASSCODE` = any passphrase. Without it, anyone who finds your URL can spend your API credit. With it, the app asks for the passcode once and stores it in that browser.
6. **Deploy.** Click **Deploy**. When the build finishes, open the site URL and pick an agent.
7. **Changing a key or password later:** edit the environment variable, then go to **Deploys → Trigger deploy → Deploy site** so the functions pick it up.

### Limits to know about

- **RentCast requests:** every new search uses one RentCast request. Identical searches are cached at Netlify's edge for 6 hours, so repeating a search doesn't use more. Watch your usage in the RentCast dashboard.

- Netlify ends a streaming function after about **60 seconds**. Some users report a cut-off at 30 seconds. ([Netlify docs](https://docs.netlify.com/build/functions/api/), [forum report](https://answers.netlify.com/t/streaming-function-hard-terminated-at-exactly-30s-instead-of-documented-60s/172286))
  - Each call here is a single model call with moderate effort, and agents are asked to keep answers under about 400 words, so answers normally finish well within that.
  - "Ask the whole team" makes 2 + N calls from your browser (route, N experts in parallel, merge), so no single function runs long.
  - If an answer is cut off, the app says so. Ask a narrower question.
- Each message sends the agent's full system prompt: about 2,000–7,000 tokens, more as knowledge folders grow. Prompt caching makes repeat messages to the same agent cheaper. The build caps each agent's knowledge folder at 120,000 characters.

## Run it locally

```bash
cd web
npm install
npm run build          # generates the agent files, type-checks, builds dist/
```

To run the UI together with the functions, use the Netlify CLI:

```bash
npm install -g netlify-cli
cd web
export ANTHROPIC_API_KEY=your-key   # only in your shell; never commit it
netlify dev
```

`npm run dev` alone starts only the UI (Vite), so the `/api/*` calls will fail. Use `netlify dev` instead. Don't put your key in a committed file; `.env` is git-ignored.

## Files

| Path | What it is |
|---|---|
| `scripts/build-agents.mjs` | Reads agents, skills and knowledge folders; writes the generated JSON |
| `src/App.tsx` | Sidebar, chat window, team mode |
| `src/api.ts` | Browser calls to `/api/chat` and `/api/route` (streams NDJSON) |
| `netlify/functions/chat.mts` | `POST /api/chat`: one agent answers, streamed; also merges a team answer |
| `src/Search.tsx` | Listing search page: filters, result cards, "Ask the team about this one" |
| `src/places.ts` | Search center points, distance helper, listing types (shared with the function) |
| `netlify/functions/listings.mts` | `GET /api/listings`: RentCast search, DC-only filter, price-outlier warning, edge caching |
| `src/Details.tsx` | "Apartment details" panel: find-the-ad links and building facts |
| `netlify/functions/property.mts` | `GET /api/property`: RentCast property record for the building (unit removed), without owner names; cached 7 days |
| `netlify/functions/route.mts` | `POST /api/route`: the orchestrator picks experts (structured output) |
| `netlify/lib/claude.mts` | API client, passcode check, input validation, error messages |
| `../netlify.toml` | Netlify build configuration (repo root) |
