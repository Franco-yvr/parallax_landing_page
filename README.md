# TensorGeeks landing page

Next.js (pages router) site, statically exported and hosted on Firebase Hosting
(project usetensorgeeks).

## Configuration

Public client-side values (Calendly link and EmailJS IDs) are read from
NEXT_PUBLIC_* environment variables. Production values are committed in
.env.production; see .env.example. Override locally with .env.local.

## Develop

    npm ci
    npm run dev

## Deploy

    npm ci
    npm run build          # writes the static site to ./out
    firebase deploy --only hosting:usetensorgeeks
