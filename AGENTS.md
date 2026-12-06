# Repository Guide

## Project

- The TypeScript v4 quick-start app is in `sample/inngest`. The repository root is not a Node.js package; run its npm commands from that directory.
- `sample/inngest` uses Next.js App Router, TypeScript, React, and Inngest v4. Read the installed Next.js documentation under `sample/inngest/node_modules/next/dist/docs/` before making framework changes; follow the version-specific APIs and deprecation guidance.
- Inngest client: `sample/inngest/src/inngest/client.ts`.
- Function definitions: `sample/inngest/src/inngest/functions.ts`.
- Inngest serving endpoint: `sample/inngest/src/app/api/inngest/route.ts`.
- The quick-start flow is triggered by `app/task.created`. `sample/inngest/src/app/api/create-task/route.ts` sends a test event, and `process-task` handles it with `step.run("handle-task")` and pauses for one second with `step.sleep("pause", "1s")`.
- Start the app in `sample/inngest` with `INNGEST_DEV=1 npm run dev`. Start the Dev Server against `http://localhost:3000/api/inngest` using the command in the root README.
- `sample/durable` is a separate legacy Inngest v3 / Node.js sample. Do not mix its APIs with the v4 sample.
- Do not document or assume unimplemented LLM, Slack approval, or database integrations in `sample/inngest`.

## Development and validation

- Start the app from `sample/inngest` with `INNGEST_DEV=1 npm run dev`.
- Run `npm run lint` and `npm run build` from `sample/inngest` to validate changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `sample/inngest/node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
