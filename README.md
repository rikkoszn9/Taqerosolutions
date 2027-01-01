# Taqero Solutions website

Next.js, React, TypeScript, Tailwind CSS and Lucide icons.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Then open http://localhost:3000.

## How it goes online

The site runs on Cloudflare Workers and is set to https://taqerosolutions.com. Once this
repository is connected in Cloudflare (Workers & Pages, Import a repository), every change on the
`main` branch goes live by itself.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

## Connect the enquiry form

Create a Resend account and an API key. In Cloudflare, open the `taqerosolutions` Worker, then
Settings, Variables and Secrets, and add `RESEND_API_KEY` as a **secret**. The addresses are set in
`wrangler.jsonc`.

taqerosolutions.com must be verified under Domains in Resend, because enquiries are sent from
`enquiries@taqerosolutions.com`. `ENQUIRY_WEBHOOK_URL` can also send enquiries to Make,
Zapier, n8n or a CRM.

Until a key is set, the form tells visitors their enquiry was not sent. To try the form on a
computer, run `npm run preview`. The form has a hidden spam trap.

## Before you launch

- `lib/site.ts`: company details and social profile links.
- `app/privacy` and `app/terms`: starting drafts. Have them checked for your country and
  company, and update the privacy policy if you add analytics or other services.

## Add your projects

Open `lib/projects.ts` and copy the example block for each project. Put screenshots in
`public/projects`. The Projects area appears once there is at least one entry. Get a client's
permission before naming them.

## Where things are

- `lib/content.ts`: services, steps, reasons and FAQ text
- `lib/projects.ts`: your projects
- `lib/demos/`: what the three demos say and how they score, all simulated
- `components/demos/`: the demo windows
- `lib/enquiry.ts`: form options and validation, shared by the form and the server
- `lib/deliver.ts`: email and webhook delivery
- `worker/index.ts`: receives the form
- `wrangler.jsonc`: Cloudflare settings and domain
- `app/globals.css`: colours and motion
- `components/`: one file per section

## AI assistant

`components/Assistant.tsx` is the chat window and `worker/assistant.ts` the server side. It runs on
Cloudflare Workers AI, so there is no extra key. What it knows and how it behaves is in
`lib/assistant/prompt.ts`; services and FAQs come from `lib/content.ts`.

- Models: `ASSISTANT_MODELS` in `wrangler.jsonc`, tried in order.
- Limits: 8 messages a minute per visitor, 40 in total (`ratelimits`, counted per Cloudflare location).
- On the Workers Free plan, the assistant pauses until 00:00 UTC once the free daily amount is used.
  On a paid plan, extra use is billed.
- Conversations are not stored.
