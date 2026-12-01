# Free AI Agents, APIs & Multi-Agent Orchestration — Internet-Wide Research Catalog

**Compiled:** 2026-11-28 · **For:** SSJ Mega Agent (chikkom) · **Machine-readable version:** `chikkom_fix/swarm/free_agents.py` · **CLI:** `chikkom-fix agents`

Scope note: this catalog extracts the actionable, verifiable landscape — GitHub repositories, official provider documentation, engineering posts, and video tutorials. "Everything ever in history" is not literally retrievable; Facebook/Instagram carry community discussion (e.g., free-API-key posts in vibe-coding groups) but no authoritative code or quota data — those platforms link back to the repos and docs below.

---

## 1. Free AI API Providers (permanent free tiers)

Verified against OpenRouter's "Free LLM APIs Compared" (updated 2026-09-24), cross-checked with `cheahjs/free-llm-api-resources` (March 2026). **Limits change frequently — re-verify before relying on a quota.**

| Provider | Free models | Limits | Context | OpenAI-compatible | Card | Trains on data | Wired into chikkom |
|---|---|---|---|---|---|---|---|
| **OpenRouter** | 20+ (multi-provider) | 20 RPM, 50/day (1,000/day w/ $10 top-up) | up to 1M | Yes | No | No | ✅ primary |
| **Groq** | Llama 3.3 70B, Mixtral | 30 RPM, 1,000/day | 128K | Yes | No | No | ✅ tier 1 |
| **Google AI Studio** | 8 Gemini/Gemma variants | 5–15 RPM, 20–1,500/day | up to 1M | Partial | No | Yes (outside EU/UK/EEA) | ✅ via free-gemini proxy |
| **Cerebras** | Llama 3.3 70B+ | 30 RPM, ~1M tokens/day | up to 1M | Yes | No | No | candidate |
| **Mistral Experiment** | Codestral, Small/Large | **~1B tokens/month** | 32K–256K | Yes | No | **Yes (required opt-in)** | candidate |
| **GitHub Models** | GPT-4o, Claude 3.5 Sonnet, Llama, Phi | 15 RPM, 150–1,000/day | 8K–128K | Yes | No | No | candidate |
| **Cloudflare Workers AI** | 20+ models | ~10K neurons/day | 2K–8K | Partial | No | No | candidate |
| **NVIDIA NIM** | Nemotron, Llama | ~1,000/day | 128K | Partial | No | No | ✅ tier 3 |
| **Hugging Face** | 100K+ OSS models | community rate-limited | varies | Partial | No | No | candidate |
| **Cohere Trial** | Command R+ | ~100/day (**non-commercial**) | 128K | Partial | No | No | candidate |
| **Chutes** | various OSS | community tier | varies | Yes | No | No | candidate |
| **Vercel AI Gateway** | multi-provider BYOK | provider-dependent | varies | Yes | No | depends | ✅ config support |
| **Ollama (local)** | any open-weight model | **unlimited** (your hardware) | varies | Yes | No | No | candidate offline fallback |

**Trial credits (evaluation only):** Baseten $30 · AI21 $10 · DeepSeek 10M tokens (R1 reasoning) · SambaNova $5 (Llama 3.1 405B, card required) · Fireworks $1 · Nebius $1.

**Hidden costs of "free":** data-training opt-ins (Google, Mistral), reduced context on free endpoints, lower quantization (quality drop), no SLA, IP/VPN blocking. For proprietary code prefer no-training providers (OpenRouter, Groq, Cerebras) or local Ollama.

**Resilience pattern (industry consensus):** router (OpenRouter) + 1–2 direct integrations (Groq for speed, Gemini for context) + automatic failover + local fallback. **chikkom already implements this** as the 8-tier FailoverRouter ending in LocalMockEngine.

---

## 2. Free / Open-Source Multi-Agent Frameworks (bulk & parallel agents)

| Framework | Repo | Orchestration pattern | Parallelism |
|---|---|---|---|
| **LangGraph** + supervisor/swarm libs | langchain-ai/langgraph | graph orchestration; supervisor routes, swarm hands off | parallel branches, Send fan-out |
| **OpenAI Agents SDK** | openai/openai-agents-python | agents + handoffs + guardrails | `asyncio.gather` over `Runner.run` (official parallel-agents cookbook) |
| **CrewAI** | crewAIInc/crewAI | role-based crews, tasks, processes | async task execution |
| **AutoGen / AG2** | microsoft/autogen · ag2ai/ag2 | conversational multi-agent, group chat | async agents |
| **MetaGPT** | FoundationAgents/MetaGPT | software-company SOPs (PM/architect/engineer) | role pipeline + message pool |
| **smolagents** | huggingface/smolagents | lightweight code agents | managed hierarchies; free/local models |
| **swarms** | kyegomez/swarms | enterprise swarm architectures (SequentialWorkflow, AgentRearrange, MixtureOfAgents, GraphWorkflow) | concurrent swarms at scale |
| **Agency Swarm** | VRSEN/agency-swarm | agencies with communication flows | multi-agency orchestration |
| **CAMEL** | camel-ai/camel | role-playing agent societies | workforce parallel channels |
| **ruflo / claude-flow** | ruvnet/ruflo | hive-mind queen/worker harness for coding CLIs | bulk spawn across worktrees |
| **claude-squad** | smtg-ai/claude-squad | detached background sessions | git worktree per agent |
| **amux** | andyrewlee/amux | minimal parallel-agent TUI | git worktree per agent |

All are free libraries — you bring your own model/API (the free tiers above work with any OpenAI-compatible one).

**Live meta-catalogs:**
- `andyrewlee/awesome-agent-orchestrators` (2.5k★, 200+ tools, continuously updated) — the definitive list of parallel-agent tooling: terminal multiplexers, desktop/web dashboards, autonomous loop runners, swarm infrastructure.
- `cheahjs/free-llm-api-resources` — canonical free-API quota tracker.
- `mlnjsh/awesome-agentic-ai` — agentic frameworks/resources.

---

## 3. Orchestration Patterns — Industry Practice → chikkom Status

| Pattern | Source | chikkom status |
|---|---|---|
| Orchestrator–worker parallel subagents | Anthropic multi-agent research system | ✅ SwarmDispatcher + asyncio.gather |
| Global concurrency cap | production reliability practice | ✅ module-level semaphore |
| **Scale effort to complexity** (1–2 workers trivial, full swarm complex) | Anthropic lesson #3 | ✅ **added this session** — auto/minimal/standard/deep |
| Anti-self-grading peer review + referee | multi-model debate practice | ✅ DebateEngine |
| Verification gates + rollback (end-state evaluation) | Anthropic | ✅ VerificationGate + RollbackManager |
| Feedback-driven repair loop (resume, don't restart) | Anthropic | ✅ added this session |
| Router + direct provider failover | OpenRouter guide | ✅ FailoverRouter, 8 tiers |
| Stage-level tracing/timing | Anthropic production tracing | ✅ StageTimings |
| Structured destructive-action policy | agent guardrails practice | ✅ ExecutionPolicy |
| Git worktree isolation per worker | claude-squad/amux/200+ tools | 🔜 planned (file-scoped workers today) |
| File leases (no concurrent same-file edits) | Mercury CLI etc. | ◐ instruction-enforced, not runtime locks |
| Filesystem artifact handoff (avoid telephone game) | Anthropic appendix | ◐ patches direct; hypotheses in-memory |

**Key Anthropic findings worth remembering:** multi-agent beat single-agent by 90.2% on breadth-first research; token spend explains 80% of performance variance; multi-agent uses ~15× chat tokens (only worth it for high-value parallelizable tasks); most coding tasks are *less* parallelizable than research — scale effort accordingly.

---

## 4. Video Resources (YouTube)

- Build a Multi-Agent AI System in Python (step-by-step): https://www.youtube.com/watch?v=zJ559DZCYzM
- LangGraph multi-agent tutorial & code walkthrough: https://www.youtube.com/watch?v=TaVTDx3kJPs
- Python + Agents: advanced multi-agent workflows: https://www.youtube.com/watch?v=WtZbDrd-RJg
- Claude Flow agent swarms setup: https://www.youtube.com/watch?v=x4z1gON7lso
- OpenAI Agents SDK handoffs deep dive: https://www.youtube.com/watch?v=LuarehusOWU
- 8 free AI API keys, no credit card (2026): https://www.youtube.com/watch?v=ddwO5RhbkR0

---

## 5. What Was Integrated Into the Mega Agent (this session)

1. **`chikkom_fix/swarm/free_agents.py`** — machine-readable registry: 13 free providers + 6 trial-credit offers + 12 frameworks + 12 patterns with implementation status + video/meta-catalog links.
2. **`chikkom-fix agents`** — CLI catalog view of everything above.
3. **Effort scaling** in `SwarmDispatcher.dispatch(effort="auto")` — syntax errors get 2 workers, unit tests 4, builds/compiles the full 6-role swarm; explicit `minimal|standard|deep` override. Saves free-tier quota for where it matters.
4. Previously integrated (same project): parallel swarm + semaphore cap, anti-self-grading debate, verification gates + rollback, feedback repair loop, 8-tier failover, stage timing, structured execution policy, 3 separate benchmark modes.

**Next expansion candidates** (free, OpenAI-compatible, no card): Cerebras (~1M tokens/day — best bulk quota), GitHub Models (free frontier access), Ollama (unlimited offline fallback). Each needs only a base-URL + key entry in the failover chain.

---

## 6. Real-Time Web Data Without Slow Scraping (added 2026-11-28)

**API Anything** (`goodnight000/api-anything`, 4k★, MIT) — **INTEGRATED** as `chikkom-fix web <site> <op> [k=v]` via `chikkom_fix/swarm/web_data.py`:
- Learns a site from its own frontend traffic (no LLM in learning); one agent learns, all agents reuse.
- Tiered calls: plain HTTP (tier 1, ~227 ms first read) → in-browser fetch (tier 2) → full render (tier 3).
- Self-healing: re-learns drifted operations, saves only after successful replay; shared catalog (114 sites, 323 reads).
- Safety: writes off by default, duplicate-refused, read-confirmed; cookies local; our client is read-only unless explicitly overridden.
- Verified live: `chikkom-fix web hacker-news search query=sqlite` → tier-1 JSON in ~4 s (first run incl. package fetch).
- Requires Node ≥ 22.13 (this machine: v24.12.0 ✓). Python client + local HTTP server (`api-anything serve`) also available.

**Alternatives/complements:** Firecrawl (hosted, LLM-ready markdown, free tier) · Crawl4AI (Apache-2.0, self-hosted) · OloStep/Oxylabs/Scrapfly (commercial real-time APIs).

**Browser agents (when a browser is truly needed):** browser-use (MIT, most popular) · Stagehand (act/extract/observe) · Skyvern (vision-based, unseen sites) · curated list: `steel-dev/awesome-web-agents`.

**New innovative agentic repos (Nov 2026 pass):**
- `GoogleChrome/modern-web-guidance` — Chrome-team skill keeping coding agents current on web best practices (SKILL.md + demos repo).
- `context.dev` — "give your agent the whole internet" (scrape/search/crawl via MCP).
- Agent-skills ecosystem: api-anything ships `.claude-plugin` + `skills/api-anything/SKILL.md` — the skill-packaging pattern your Antigravity prompts-chat workflow uses.

**Video/docs for this category:**
- API Anything 49-second explainer + recorded agent-race benchmarks: repo `docs/media/` and `docs/demos/README.md`
- context.dev — Give Your AI Agent the Whole Internet: https://www.youtube.com/watch?v=lnkzDJZ779Y
- Website Traffic API for AI Agents (Free + MCP, 2026): https://www.youtube.com/watch?v=YsFV8dty0n4
- Getting Started with MCP: https://www.youtube.com/watch?v=Oonsq6okn-4
- Build an MCP Server from Scratch: https://www.youtube.com/watch?v=0QmrwzPCeaQ
- Oxylabs real-time data test: https://www.youtube.com/watch?v=9gncLe_Jj-0
- Modern Web Guidance 1.0 announcement: https://developer.chrome.com/blog/modern-web-guidance-v1

## 7. Gemini Web→API Gateway Family (added 2026-11-28)

Self-hosted proxies that turn gemini.google.com web sessions (or official CLI/OAuth logins) into OpenAI-compatible APIs — no paid API key. **All are wireable into the Mega Agent failover chain** via `EXTRA_OPENAI_GATEWAYS` (comma-separated base URLs); inspect with `chikkom-fix gateways` (catalog + live health probes). Registry: `chikkom_fix/swarm/free_agents.py::WEB2API_GATEWAYS`, wiring helpers: `chikkom_fix/swarm/gateways.py`.

| Repo | Form | Formats | Multi-account | Standout |
|---|---|---|---|---|
| zexadev/gemini-web2api-go (1.1k★, verified) | Go binary, :8083 | OpenAI + Gemini native + /v1/videos + MCP | cookie pool auto-renew + proxy pool | Chrome 146 TLS fingerprint; strict_model → 429 instead of silent downgrade; admin panel; anonymous tier needs no cookie |
| router-for-me/CLIProxyAPI | Go server + GUI | OpenAI/Claude/Gemini/Codex | OAuth round-robin | wraps OFFICIAL CLI channels (Gemini CLI, Antigravity, Claude Code, Codex) — no cookie scraping; safest if those CLIs are logged in |
| Nativu5/Gemini-FastAPI | Python FastAPI | OpenAI Chat+Responses, Gemini | account pool + per-account proxies | multi-turn session reuse, structured outputs, images |
| ntthanh2603/gemini-web-to-api | Go (Fiber) | OpenAI/Claude/Gemini | auto-rotating cookies | image/video/music/Canvas, citation stripping |
| Sophomoresty/gemini-web2api | Python single file | OpenAI Chat+Responses, Gemini | single cookie + proxy | minimalist, one dep (httpx), built-in web search |
| n0madic/go-gemini-web2api | Go static binary | OpenAI + Anthropic /v1/messages + Gemini | single cookie rotation | zero external deps, live model discovery |
| qutek/gemini-web-api | TS (Hono) monorepo | OpenAI, Gemini | cookie pool load-balancing | async JS/TS SDK + proxy server |
| HanaokaYuzu/Gemini-API | Python async lib + CLI | SDK only (no HTTP server) | single cookie auto-refresh | most mature wrapper; Gems/media/deep research; needs a server wrapper to act as gateway |
| cyberanrhy/gemini-claude-web2api | multi-provider | OpenAI (unified) | Gemini + Claude cookie pools | both providers in one server |
| ikhsan3adi/gemini-web2api | Go binary | OpenAI | single cookie | TLS impersonation, vision, tool calling |
| Lutiancheng1/gemini-webapi-proxy | Docker | OpenAI | macOS Safari cookie auto-sync | macOS-host oriented |
| IT-BAER/gemini-api-proxy | server | OpenAI + Anthropic | Code Assist endpoints | targets Gemini Code Assist, not consumer web |

⚠️ **idjqhs/gemini-pro-engine — DO NOT RUN.** Despite SEO-friendly README claims of a "multimodal orchestration SDK", the repo contains no Python package (13 commits, static `index.html` site) and pushes a "PowerShell Installer" — a classic malware-lure pattern. Cataloged in the registry with `status: warning` for awareness only.

**Wiring example (zexadev binary):**
```
gemini-web2api-go_windows_amd64.exe --port 8083 --admin-token <token>
set EXTRA_OPENAI_GATEWAYS=http://localhost:8083/v1
chikkom-fix gateways        # verify ✓ online + model list
chikkom-fix bench --mode integration   # measure real accuracy/latency
```
Note: web2api-go's `/v1/models` requires no auth for health, but chat calls need the `sk-gemini-…` key from its admin panel; anonymous tier gives gemini-3.5-flash-lite + web search with zero cookies.

## 8. Quality Upgrades: Compression, Repair Memory, Live Verification (added 2026-11-28)

**Context compression** (`chikkom_fix/swarm/compression.py`, Headroom/Caveman pattern): deterministic no-LLM compression of stderr/context/feedback before worker prompts. Error-bearing lines always kept; duplicates collapsed; stderr TAIL prioritized (Python puts the exception last); explicit omission markers, never silent cuts. Wired into `dispatcher._build_prompt`.

**Persistent repair memory** (`chikkom_fix/swarm/repair_memory.py`, claude-mem pattern): JSON store at `~/.chikkom/repair_memory.json` (override: `CHIKKOM_MEMORY_PATH`). Stable error signatures (file + exception + normalized message). Known-bad patches are skipped before application; past verified fixes are injected as worker hints. Corrupt store degrades to empty; atomic writes; bounded history. Tests/benchmarks use an isolated temp store.

**Baseline-aware Gate 4** (`patcher/verification.py`): `capture_baseline()` records pre-existing suite failures BEFORE patching; Gate 4 then fails only on NEW failures. Fixes the flaw where a perfect patch was rejected because of unrelated pre-existing failures.

**First REAL live-provider measurements (2026-11-28, gemini-web2api-go anonymous tier via unified gateway :8090):**
- Integration benchmark: **3/3 passed** — single round-trip TTFB ~4.9 s; 2 parallel calls wall 4.4 s vs sequential 8.8 s (**2× parallel speedup proven live**)
- Full live fix loop on a real ZeroDivisionError: swarm 5.2 s (2 workers, 100% confidence), debate 10.4 s (97% consensus), all 4 gates passed, fix verified and file runs. Repair memory + baseline tolerance both engaged. End-to-end 177 s (dominated by two full-suite verification runs, 161 s).
- Health-check bugs found & fixed live: 404 on /health stopped the probe chain (now tries /v1/models); double-/v1 URL suffix; 1 s timeout too short for slow gateways (now 3 s).
- Provider started: `D:\chikkom\providers\gemini-web2api-go\gemini-web2api-go.exe --port 8002 --api-key unified-gateway` (anonymous, no cookies). Unified gateway forwards `Bearer unified-gateway`. Use `FREE_GEMINI_MODEL=gemini-3.6-flash` for the anonymous tier.

## 9. Worktree Isolation + Live Mutation Fix-Rate Study (added 2026-11-28)

**Worktree isolation** (`chikkom_fix/swarm/worktree.py`, Worktrunk pattern) — opt-in `chikkom-fix run --isolate <cmd>`: patches are applied and verified inside a detached git worktree from HEAD; the live working tree (including uncommitted WIP) is never touched. Only a fully verified fix is copied back, and only the single target file. Non-git files fall back to the in-place rollback flow. 3 tests with real temp git repos verify WIP survival and failed-fix non-touching.

**Live mutation fix-rate study** (`tests/mutation_study.py`, run: `python -m tests.mutation_study [--n 5] [--mock]`): injects known bugs via MutationEngine into scratch modules with strict targeted tests, runs the full LIVE fix loop, counts verified fixes. Results in `tests/mutation_study_results.json`.

**First REAL measured fix rate (2026-11-28, anonymous gemini-3.6-flash tier via :8090→:8002):**
- **2/3 = 67%** on injected bugs (2 tasks skipped: no injection targets found)
- Fixed: LOG operator flip (`==`→`!=`), OBO constant in function logic
- Missed: OBO mutation landed in the `__main__` assert constant (4→5) — the swarm patched the function instead of the corrupted assertion; a genuinely harder case
- This is the honest real-model number — distinct from the 100% offline logic benchmarks. Free Flash-Lite tier ceiling; stronger models (cookie-backed 4 Hydrogen, Cerebras, GitHub Models) should raise it.

**Next free-quota expansions (need user keys):** Cerebras (`CEREBRAS_API_KEY`, ~1M tokens/day), GitHub Models (`GITHUB_TOKEN`, free GPT-4o/Claude) — both OpenAI-compatible; add via `EXTRA_OPENAI_GATEWAYS` or a failover tier.

## 10. Cookie Connection + Token-Budget Bug Fix (added 2026-11-28, later)

**User's Gemini cookie is LIVE:** the installed Chrome extension (`D:\chikkom\free-gemini-api\gemini-extension`, hardwired to `http://127.0.0.1:8001/api/sync-cookies` + WS :9226) showed "Disconnected" only because free-gemini-api.exe wasn't running. Started it (PID 1836) → extension auto-synced 93 cookies, account workers active. Unified gateway restarted (timeout 45→120 s for thinking models) → 2 backends ready (:8001 cookie-backed, :8002 anonymous).

**Real bug found & fixed:** NVIDIA/Groq failover tiers had hardcoded `max_tokens: 1024` — reasoning models (Nemotron) spent the whole budget thinking and emitted no JSON → intermittent 0% study runs ("Here's a thinking process:" as content). Fixed: 4096 for NVIDIA/Groq; free-gemini tier now sends explicit `max_tokens` (8192 thinking / 2048 otherwise). Unified gateway backend timeout 45→120 s.

**Honest provider attribution:** the failover chain answers from NVIDIA Nemotron first (key present in .env), so swarm study numbers measure the failover chain, not pure Gemini. Cookie-backed Gemini models verified working directly: gemini-4-argon (frontier, free tier) and gemini-3.8-flash-thinking-high return correct JSON patches via :8001 and :8090.

**Final stable live mutation study: 2/3 = 67%** (calc ✓ 1 attempt, last ✓ 1 attempt, total ✗ 2 attempts — the corrupted-assert case), consensus 94–100%, repair loop engaged. Matches the earlier chain measurement; the token-budget fix removed the intermittent 0% failures.

## 11. Primary Sources

- OpenRouter — Free LLM APIs Compared (2026): https://openrouter.ai/blog/tutorials/free-llm-apis-compared/
- API Anything: https://github.com/goodnight000/api-anything
- Anthropic — How we built our multi-agent research system: https://www.anthropic.com/research/multi-agent-research-system
- Anthropic — Building effective agents: https://www.anthropic.com/research/building-effective-agents
- awesome-agent-orchestrators: https://github.com/andyrewlee/awesome-agent-orchestrators
- free-llm-api-resources: https://github.com/cheahjs/free-llm-api-resources
- LangGraph multi-agent docs: https://docs.langchain.com/oss/python/langgraph/workflows-agents
- OpenAI Agents SDK parallel agents cookbook: https://developers.openai.com/cookbook/examples/agents_sdk/parallel_agents
- OpenAI Agents SDK orchestration docs: https://openai.github.io/openai-agents-python/multi_agent/
- kyegomez/swarms: https://github.com/kyegomez/swarms
- ruvnet/ruflo (claude-flow): https://github.com/ruvnet/ruflo