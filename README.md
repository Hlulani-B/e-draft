# E-Draft

Demo: https://youtu.be/YzfwQujoPLM

AI powered email drafting, right from your inbox.

Type a prompt, get a fully drafted email, hit send. Built with React, Node/Express, Groq, and the Gmail API.

Live app: [e-draft-rho.vercel.app](https://e-draft-rho.vercel.app)

## Overview

E-Draft is a sleek AI powered email assistant with a premium, Canva inspired interface. It combines an open source LLM (`gpt-oss-20b` via Groq), Firebase Google Sign-In for frictionless authentication, and the Gmail API, letting users draft, polish, and send emails directly from their authenticated account.

## Features

The interface uses a modern workspace with Plus Jakarta Sans and Inter font pairing, inspired by Canva's design language. You can instantly rephrase, formalize, or write emails from scratch using `openai/gpt-oss-20b`. Login is one click Google Sign-In through Firebase Auth, so there's no friction getting started. Emails send directly through the Gmail API using OAuth 2.0 access tokens captured at login. Input fields are responsive with active focus states so the whole thing feels considered rather than thrown together.

## Tech stack

The frontend is React built with Vite, styled with custom CSS. Authentication runs through Firebase Auth using the Google OAuth 2.0 provider. The AI engine is the Groq SDK running `openai/gpt-oss-20b`. Emails are sent through the Google APIs Client Library using the Gmail v1 REST protocol.

## Setup and installation

You'll need Node.js installed, a Firebase project configured, and a Google Cloud project with the Gmail API enabled.

Clone the repository:

```bash
git clone https://github.com/Hlulani-B/e-draft.git
cd e-draft
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the root directory with your environment variables:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
GROQ_API_KEY=your_groq_api_key
```

Make sure the `https://www.googleapis.com/auth/gmail.send` scope is authorized in your Google Cloud Console.

Then run it locally:

```bash
npm run dev
```

## A note on OAuth testing

Because E-Draft uses the restricted Gmail `Mail.Send` scope, while it's in Testing Mode you'll need to manually add authorized testing emails in the OAuth Consent Screen dashboard in Google Cloud Console. Unverified users will see an "Advanced/Unverified App" warning, just click Advanced and proceed to continue. For a public production rollout, the app would need to go through Google's sensitive scope review.

## Challenges and technical decisions

Building this surfaced a few real problems beyond just wiring APIs together.

Deploying the React/Vite frontend on Vercel caused 404s whenever someone refreshed a page, a classic single page app routing gap. Fixed it with a custom rewrite rule in `vercel.json` so all routes fall back to `index.html`.

For OAuth scope, I went with `gmail.send` instead of `gmail.compose`, since the app only needs to send messages rather than manage drafts. A narrower scope means less friction during Google's sensitive scope review and better trust from users.

Institutional Google accounts kept triggering "unverified app" warnings and login failures until they were whitelisted. Sorted that by manually adding test users in the Cloud Console's OAuth consent screen.

The LLM occasionally wrapped its JSON responses in markdown code fences, which broke `JSON.parse()`. Fixed it by stripping the markdown fences before parsing, so `EmailComposer` now handles inconsistent model formatting without falling over.

The Gmail API expects raw email content in base64url encoding, not standard base64. Got that right in `GmailService` so sent messages don't get rejected or come out malformed.

At one point an `.env` file with live secrets got accidentally committed in a related repo and was caught by GitHub's push protection. Fixed by rewriting the git history to remove the exposed commit, adding `.env` to `.gitignore`, and rotating the affected keys.

## Contributing

Contributions, issues, and feature requests are welcome, check the issues page: https://github.com/Hlulani-B/e-draft/issues

## License

MIT
