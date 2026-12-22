<p align="center">
  <img src="public/logo.svg" width="72" alt="">
</p>

<h1 align="center">VidyaSarthi</h1>

<p align="center">
  <a href="https://github.com/Abhiman67/VidyaSarthi/actions/workflows/ci.yml"><img src="https://github.com/Abhiman67/VidyaSarthi/actions/workflows/ci.yml/badge.svg?branch=main" alt="GitHub Actions CI on main"></a>
  <a href="https://vidyasaarthin.vercel.app/"><img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2FAbhiman67%2FVidyaSarthi%2Fcommits%2Fmain%2Fstatus&amp;query=%24.statuses%5B0%5D.state&amp;label=Vercel&amp;logo=vercel&amp;color=161616" alt="Vercel deployment status on main"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-ISC-06402B" alt="ISC License"></a>
</p>

<p align="center">
  <strong>An AI study workspace for the web and macOS</strong><br>
  Organize coursework, turn lecture notes into practice questions, and plan what to study next.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-171717?logo=nextdotjs&amp;logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&amp;logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&amp;logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Electron-2B2E3A?logo=electron&amp;logoColor=9FEAF9" alt="Electron">
  <img src="https://img.shields.io/badge/Tailwind_CSS-075985?logo=tailwindcss&amp;logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Prisma-2D3748?logo=prisma&amp;logoColor=white" alt="Prisma">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&amp;logoColor=white" alt="PostgreSQL">
</p>

<p align="center">
  <a href="https://vidyasaarthin.vercel.app/"><strong>Open the website</strong></a> ·
  <a href="https://github.com/Abhiman67/VidyaSarthi/releases/tag/v1.0.0-unsigned-review">Mac prerelease</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="docs/README.md">Documentation</a>
</p>

<p align="center">
  <img src="docs/images/overview.png" width="69%" alt="Web workspace with study prompts, a note attachment button, and a suggested plan for a graph traversal quiz">
  <img src="docs/images/menu-bar.png" width="28%" alt="Mac menu bar showing two completed tasks, two remaining tasks, and a revision session">
</p>

<p align="center"><em>The web workspace and the macOS Today panel, shown with sample coursework.</em></p>

VidyaSarthi keeps an assignment, its deadline, the files you need, and your study plan together. Start with a task or sync an assignment from Google Classroom. Attach your notes, ask Study Coach to explain a concept, and check the cited material before you practice. On a Mac, you can check what’s still due from the menu bar.

> [!IMPORTANT]
> The [Mac download](https://github.com/Abhiman67/VidyaSarthi/releases/tag/v1.0.0-unsigned-review) is an **unsigned review build** for Apple silicon Macs running macOS 15 or later. It has no Developer ID signature or notarization. macOS may block it. See the [release guide](docs/desktop-release.md) for checksums, installation status, and build instructions.

## A study session in VidyaSarthi

Suppose you have a graph traversal quiz on Friday and a programming lab due the same week.

1. **Plan the week.** Add both deadlines in Tasks or connect Google Classroom. Open **Today** to see overdue work, upcoming tasks for the day, and revision sessions in your time zone.
2. **Collect the material.** Upload a lecture PDF or write a Markdown note in **Knowledge**. Link related notes with `[[Breadth-first search]]`, browse backlinks, and attach the relevant files to the assignment.
3. **Practice with Study Coach.** Ask “Using my notes, explain why breadth-first search finds a shortest path in an unweighted graph. Then quiz me one question at a time.” Check the sources and compare your answers with the practice key.
4. **Schedule the next review.** Review the proposed study sessions before adding them to your planner. Check the Mac menu bar for the remaining lab work while you code.

<details>
<summary>See the daily plan and Study Coach</summary>

![Today view with four sample tasks for a data structures course and a campus route planner](docs/images/today.png)

![Study Coach with suggested prompts for a course explanation, quiz, and study plan](docs/images/agents.png)

</details>

## What you can do

| Area | Features |
| --- | --- |
| Coursework | Sync Classroom courses, materials, and deadlines. Link tasks to sources, track concept mastery, and schedule revision. |
| Notes and files | Organize Markdown notes with folders, tags, templates, and a link graph. Restore revisions and export or import a JSON backup. |
| Study tools | Generate explanations, summaries, flashcards, quizzes, and study plans from selected material. Assignment practice uses self-checks with visible answers. |
| Projects | Break a project into milestones and tasks. On Mac, ask Codex to propose changes in a selected folder and review them before applying. |
| Career preparation | Track applications, review skill gaps, draft cover letters, and practice interviews. |
| Routines and approvals | Schedule recurring work, pause routines, review proposed actions, and inspect activity in the audit log. |

### Six specialist agents

Onboarding suggests a team based on your goals. Each [agent template](src/lib/agents.ts) defines a role and how it should respond.

| Agent | Example prompt |
| --- | --- |
| Study Coach | “Build a revision plan around my next two deadlines.” |
| Project Guide | “Which features can I finish before my project review?” |
| Code Mentor | “Give me a hint about this bug and a test case that exposes it.” |
| Career Scout | “Compare my résumé with this internship description. Which skills need evidence?” |
| Writing Buddy | “Tighten the introduction to my lab report and explain the edits.” |
| Interview Coach | “Run a mock frontend interview and give feedback after each answer.” |

## Architecture

The browser and Mac app share the Next.js workspace and the same account data. The packaged Mac app serves its pages on `127.0.0.1` and forwards API requests through a paired session. Sign-in, storage, and scheduled work stay on the service. The Mac app needs a connection for live workspace data.

```mermaid
flowchart TD
    Web["Browser"] --> Site["Next.js website"]
    Site --> API["Authenticated API routes"]
    Mac["Electron app"] --> Local["Bundled Next.js workspace"]
    Mac --> Panel["Today menu bar panel"]
    Panel --> API
    Local --> Proxy["Electron API proxy"]
    Proxy --> API
    API --> DB[("PostgreSQL via Prisma")]
    API --> Storage["S3-compatible file storage"]
    API --> Google["Classroom, Drive and Calendar"]
    API --> AI["Hosted AI providers"]
    Mac --> Provider["Gemini API or Codex CLI"]
    Mac --> Folder["User-selected project folder"]
```

| Layer | Technologies |
| --- | --- |
| Web and API | Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Auth.js, Zod |
| macOS | Electron 45, Electron Packager, sandboxed renderers, context-isolated IPC |
| Persistence | Prisma 6, SQLite for local development, PostgreSQL for deployment |
| Document processing | PDF.js, Tesseract.js for English OCR, JSZip for DOCX |
| AI | OpenAI, Gemini, Codex CLI, optional OpenAI embeddings |
| Jobs and hosting | Inline jobs by default, optional BullMQ and Redis worker, Vercel Cron |
| Testing | Vitest, Node.js test runner, disposable SQLite databases |

### How answers use your files

The web app uses retrieval-augmented generation (RAG) to bring relevant excerpts into a conversation.

1. **Extract.** The [upload route](src/app/api/files/route.ts) accepts PDF, DOCX, TXT, and Markdown files up to 10 MB. The [parser](src/lib/parser.ts) tries English OCR when a PDF has no extractable text. The ingestion pipeline keeps up to 20,000 characters per file for search.
2. **Index.** [Background jobs](src/lib/jobs/processors.ts) split text into overlapping chunks. If `OPENAI_API_KEY` is configured, they request `text-embedding-3-small` vectors and store them alongside the chunks.
3. **Retrieve.** [Search](src/lib/retrieval.ts) combines keyword matches with cosine similarity when embeddings are available. Keyword search still works without an embedding key. Stored vectors are scored in the application, so large libraries need separate scale testing.
4. **Answer.** The [chat context builder](src/lib/agents/chat-context.ts) checks file ownership, prioritizes attached material, and supplies source names with excerpts. Study Coach is instructed to identify when it has no matching course source.

On Mac, interactive chat and workspace planning use keyword retrieval and the selected Gemini or Codex connection. The service still handles uploads, indexing, and scheduled routines. The [desktop capability map](docs/desktop-capabilities.md) explains what each provider receives and where results are saved.

### Account pairing and recovery

- **Pairing.** The browser approves a [single-use connection request](src/lib/desktop/pairing.ts) that expires after five minutes. The Mac receives its own session.
- **Approvals.** The [agent orchestrator](src/lib/agents/orchestrator.ts) checks ownership and pauses actions that require approval. The service records the decision and the run status.
- **Interrupted saves.** The Mac encrypts completed AI responses in a [local journal](desktop/turn-journal.cjs) before syncing. If the connection drops, choose **AI Connections → Recover saved state** to retry the save without calling the model again.

## Run locally

Use **Node.js 24**, **npm**, and **Bun**. The seed script, integration test runner, and optional queue worker use Bun. The following commands assume a POSIX shell. You can explore the web workspace with SQLite and mock chat responses without Google credentials, Redis, or a paid AI key.

### 1. Install dependencies

```sh
git clone https://github.com/Abhiman67/VidyaSarthi.git
cd VidyaSarthi
npm ci
cp .env.example .env
```

Generate a secret with the following command and paste its output into `AUTH_SECRET` in `.env`. Keep this file private.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep the defaults `DATABASE_URL="file:./dev.db"`, `NEXTAUTH_URL="http://localhost:3000"`, and `ALLOW_MOCK_AI="true"` for the first run. Leave the provider keys empty for mock chat.

### 2. Initialize the database and start the website

```sh
touch prisma/dev.db
npx prisma generate
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Open [localhost:3000](http://localhost:3000), create an account, and choose your goals. Seeding installs the six agent templates. It does not create a student login. To check the setup, create a task due today and open **Today**.

### 3. Run the Mac app

On an Apple silicon Mac running macOS 15 or later, set `DESKTOP_APP_ENABLED="true"` in `.env` and restart the web server. In a second terminal, run the following command from the project root.

```sh
npm run desktop:dev
```

Choose **Connect in browser**, sign in, and approve the pairing you started. Open **VidyaSarthi → AI Connections** to save a Gemini key or select a separately installed and authenticated Codex CLI. Mock web chat does not configure desktop AI.

For a different development server, set `VIDYASARTHI_SERVICE_URL` when launching Electron. The URL must match the service’s authentication origin. Use HTTPS outside loopback development.

<details>
<summary>Build and inspect a Mac package</summary>

For a disconnected build that tests packaging, run the following commands.

```sh
npm run desktop:package:review
npm run desktop:inspect
```

This local **VidyaSarthi Review** build deliberately uses a placeholder service address and cannot sign in. To package an app that can pair, deploy the desktop endpoints, enable `DESKTOP_APP_ENABLED` on the service, and replace the example origin below with your trusted HTTPS origin.

```sh
VIDYASARTHI_RELEASE_ORIGIN=https://your-service.example npm run desktop:package
```

The packaged service origin is fixed at build time. See the [Mac release guide](docs/desktop-release.md) for signing, notarization, verification, and updates.

</details>

## Configuration

Start with [`.env.example`](.env.example). Restart the service after changing environment variables.

| Capability | Settings |
| --- | --- |
| Web AI | Set `GEMINI_API_KEY` or `OPENAI_API_KEY`. If both are present, choose `CHAT_AI_PROVIDER=gemini` or `openai`. Set `ALLOW_MOCK_AI=false` for live use. |
| File embeddings | Set `OPENAI_API_KEY` before indexing. Reindex existing uploads to add vectors. |
| Google services | Set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and a separate `ENCRYPTION_KEY` for stored OAuth tokens. |
| Email | Set `RESEND_API_KEY` and `EMAIL_FROM` for password resets and workspace invitations. |
| Scheduled routines | Set `CRON_SECRET` for the daily scheduler and Classroom sync. |
| Background worker | Set `JOB_EXECUTION_MODE=redis` and `REDIS_URL`, then run `npm run worker` as a separate process. Otherwise jobs run inline. |
| Hosted file storage | Set `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_ACCESS_KEY`, and `S3_SECRET_KEY`. Use `S3_SESSION_TOKEN` for temporary credentials. |

### Google connections

Enable the APIs you need in Google Cloud and register the matching redirect URLs on your OAuth client. Replace `http://localhost:3000` with your deployed origin for hosted environments.

| Connection | Local redirect URL | Access |
| --- | --- | --- |
| Google sign-in | `http://localhost:3000/api/auth/callback/google` | Optional account login with `ENABLE_GOOGLE_SIGN_IN=true` |
| Classroom | `http://localhost:3000/api/integrations/classroom/callback` | Read courses, coursework, and published materials |
| Drive | `http://localhost:3000/api/integrations/drive/callback` | Read and import selected files and Classroom attachments |
| Calendar | `http://localhost:3000/api/integrations/calendar/callback` | Read calendar events |

Connect Classroom, Drive, and Calendar under **Settings → Connected Integrations**. Classroom can list attachments, but importing their contents requires a separate Drive connection. If course materials are missing, check the [requested scopes](src/lib/integrations/scopes.ts) and your institution’s access rules.

## Tests and verification

The three suites cover **179 automated checks**. The integration script uses the `sqlite3` command-line tool, a temporary database, and isolated file storage.

| Command | Coverage |
| --- | --- |
| `npm test` | 114 unit tests for application logic, AI responses, permissions, and date handling |
| `npm run test:integration` | 48 integration tests for database workflows, account isolation, pairing, and recovery |
| `npm run test:desktop` | 17 desktop checks for provider connections, streaming, project changes, and the Today panel |
| `npm run typecheck` | TypeScript validation |
| `npm run lint` | ESLint checks |

See the [Mac verification record](docs/mac-app-verification.md) for dated test results and the [manual QA guide](docs/e2e-qa.md) for end-to-end checks. Automated tests do not establish production OAuth access or macOS distribution approval.

## Deploy the web service

1. **Configure PostgreSQL.** Set `DATABASE_URL` to your PostgreSQL connection string. For a new empty database, run `npm run db:pg-bootstrap`. For an existing deployment, back it up and confirm its migration history matches [the PostgreSQL baseline](prisma/postgres/migrations) before running `npm run db:pg-deploy`.
2. **Configure the host.** Set `NEXTAUTH_URL` to the public origin and supply production secrets, AI settings, and the integrations you use. Enable desktop endpoints if Macs will connect.
3. **Verify uploads.** Configure S3-compatible storage and test saving, retrieving, and deleting a sample file before accepting student uploads. Local files are not migrated automatically.
4. **Deploy on Vercel.** [`vercel.json`](vercel.json) runs `npm run build:vercel` with the PostgreSQL Prisma client and schedules `/api/responsibilities/tick` daily at 01:00 UTC. Run the Redis worker separately if you enabled it.
5. **Check the deployment.** Inspect `/api/health` for database and queue status. Test sign-in, file access, and any configured integrations. Review the [launch checklist](docs/launch-checklist.md) and [backup guide](docs/backups.md).

The web app is in preview. Billing is inactive. GitHub, Gmail, and Notion actions are previews and do not contact those providers.

## Repository guide

| Path | Contents |
| --- | --- |
| [`src/app/`](src/app) | Public website, workspace pages, and API routes |
| [`src/components/`](src/components) | Shared React components and desktop views |
| [`src/lib/agents/`](src/lib/agents) | Agent planning, chat context, run state, and orchestration |
| [`src/lib/integrations/`](src/lib/integrations) | Google OAuth, sync, and import logic |
| [`src/lib/jobs/`](src/lib/jobs) | Job dispatch, file processing, and queue workers |
| [`src/lib/desktop/`](src/lib/desktop) | Account pairing, desktop requests, and result persistence |
| [`desktop/`](desktop) | Electron main process, preload bridges, menu bar, and packaging |
| [`prisma/`](prisma) | Separate SQLite and PostgreSQL schemas and migrations |
| [`docs/`](docs/README.md) | Developer guides, [privacy notes](docs/privacy.md), and release records |

## Author

Created and maintained by [Abhishek](https://github.com/Abhiman67).

## License

VidyaSarthi is licensed under the [ISC License](LICENSE).

Copyright © 2026 Abhishek.
