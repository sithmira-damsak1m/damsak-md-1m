# DAMSAK MD MINI 🤖

Your Smart AI Assistant — a premium, WhatsApp-inspired (but visually original) AI
chat app built with Next.js, TypeScript, Tailwind CSS, and the Claude API.

## Features

- Full chat UI: sidebar with chat history, search, new/rename/delete chat
- Streaming-free but fast request/response chat backed by `/api/chat`
- Markdown rendering with syntax-highlighted code blocks
- Copy / regenerate / delete on every message
- Typing indicator, auto-scroll, timestamps, date separators
- Image/file upload UI, emoji picker
- Dark / Light / System theme
- Settings panel (enter-to-send, sound, clear data, export conversations as JSON)
- Fully responsive: slide-out sidebar on mobile, desktop split view
- Keyboard shortcuts (Enter to send, ⌘/Ctrl+N new chat, ⌘/Ctrl+K search, Esc to close dialogs)
- Secure backend: API keys never touch the browser, request validation, rate limiting

## Project structure

```
damsak-md-mini/
├─ app/
│  ├─ api/chat/route.ts        # Secure server route that talks to the AI provider
│  ├─ layout.tsx                # Root layout, fonts, metadata
│  ├─ page.tsx                  # Composes sidebar + chat window + modals
│  └─ globals.css               # Tailwind layers, theme, markdown/code styling
├─ components/
│  ├─ chat/                     # ChatWindow, MessageBubble, Composer, etc.
│  ├─ sidebar/                  # Sidebar, ChatListItem, SearchBox
│  ├─ settings/                 # SettingsModal, AboutModal
│  ├─ providers/                # AppProviders (global state context)
│  └─ ui/                       # Logo, IconButton, Modal
├─ hooks/
│  ├─ useChats.ts               # Chat CRUD + sending messages
│  └─ useSettings.ts            # Theme + preferences
├─ lib/
│  ├─ ai/
│  │  ├─ provider.ts            # AiProvider interface (provider-agnostic contract)
│  │  ├─ anthropic.ts           # Claude implementation of AiProvider
│  │  └─ index.ts               # getAiProvider() factory — reads AI_PROVIDER env var
│  ├─ rateLimit.ts              # In-memory per-IP rate limiter
│  ├─ storage.ts                # localStorage persistence (swap for a DB later)
│  ├─ constants.ts              # Brand strings, system prompt, storage keys
│  └─ utils.ts                  # Formatting helpers
├─ types/chat.ts                # Shared TypeScript types
├─ .env.example                 # Copy to .env.local and fill in your key
└─ package.json
```

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_api_key_here
ANTHROPIC_MODEL=claude-sonnet-4-6
ANTHROPIC_MAX_TOKENS=1024
RATE_LIMIT_PER_MINUTE=20
```

Get a Claude API key from the [Anthropic Console](https://console.anthropic.com/).
`.env.local` is already git-ignored — never commit real keys.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

## Adding another AI provider

The app talks to AI models only through the `AiProvider` interface in
`lib/ai/provider.ts`. To add a new provider (e.g. OpenAI):

1. Create `lib/ai/openai.ts` exporting a class that implements `AiProvider`
   (a `complete()` method that returns `{ content: string }`).
2. Register it in the `switch` inside `lib/ai/index.ts`.
3. Set `AI_PROVIDER=openai` in `.env.local` and add its API key.

No other file — not the API route, not any component — needs to change.

## Security notes

- The Claude API key lives only in server environment variables and is read
  inside `app/api/chat/route.ts`, which runs on the server (`runtime = "nodejs"`).
  It is never sent to, or bundled into, client-side JavaScript.
- `/api/chat` validates the request shape and message length before calling
  the provider, and applies a simple per-IP rate limit
  (`RATE_LIMIT_PER_MINUTE`, in-memory — swap for Redis/Upstash in a
  multi-instance deployment).
- Chat history is stored in the browser's `localStorage` for zero-setup use.
  Swap the functions in `lib/storage.ts` for real API/database calls to add
  accounts and server-side persistence; no other file needs to change.

## Deployment

### Vercel (recommended)

1. Push this project to a GitHub/GitLab repo.
2. Import it in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` in the Vercel project
   settings (Settings → Environment Variables).
4. Deploy. Vercel builds with `npm run build` and serves `app/api/chat`
   as a serverless function automatically.

### Any Node host (Render, Railway, Fly.io, a VPS, etc.)

```bash
npm install
npm run build
npm run start   # serves on PORT (default 3000)
```

Set the same environment variables from `.env.example` on the host.

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS ·
`@anthropic-ai/sdk` · `react-markdown` + `remark-gfm` + `rehype-highlight`
