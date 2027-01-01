# Taqero Solutions website

Next.js, React, TypeScript, Tailwind CSS and Lucide icons.

## Run it

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Then open http://localhost:3000.

## Put it online for free

Netlify's free plan can be used for business sites and includes a free address such as
`taqero-solutions.netlify.app` (if the name is available). Vercel's free plan is for
non-commercial use only, so a business site there needs a paid plan.

1. Put the contents of this folder in a new GitHub repository, with `package.json` at the top level.
2. At netlify.com, choose to import an existing project from GitHub and pick the repository.
   Netlify detects Next.js by itself.
3. Add the environment variables from `.env.example`, then deploy.
4. Change the site name in Netlify's settings to `taqero-solutions`.
5. In Netlify's domain settings, add `taqerosolutions.com` and make it the primary domain.
6. Where the domain's DNS is managed, add the records Netlify shows. At Cloudflare, set them to
   "DNS only" (grey cloud) so Netlify can issue the security certificate.

The site already uses https://taqerosolutions.com as its address. To change it, set
`NEXT_PUBLIC_SITE_URL`.

## Connect the enquiry form

Copy `.env.example` to `.env.local` and use one or both:

- **Email:** create a Resend account, verify your domain, then set `RESEND_API_KEY`,
  `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`.
- **Webhook:** set `ENQUIRY_WEBHOOK_URL` to a Make, Zapier, n8n or CRM address.

Until one is set, the form tells visitors their enquiry was not sent.
Send yourself a test enquiry after deploying.
The form has a hidden spam trap. If spam still gets through, add rate limiting at your host.

## Before you launch

- `NEXT_PUBLIC_SITE_URL`: your real domain.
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
- `app/api/enquiry/route.ts`: receives the form
- `app/globals.css`: colours and motion
- `components/`: one file per section
