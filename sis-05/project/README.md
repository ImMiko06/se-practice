# Smart Campus Room Availability Checker

A small React and TypeScript demonstration that evaluates room booking requests locally.
It uses fictional rooms and bookings only. It is not connected to a campus system.

## Requirements

- Node.js 18 or newer
- npm (use the committed `package-lock.json`)

## Setup and commands

From this directory:

```sh
npm ci
npm test
npm run build
npm run dev
```

`npm test` runs the Vitest suite. `npm run build` runs TypeScript compilation and builds the
Vite app. `npm run dev` starts the local development server; open the URL printed by Vite.
There is no lint script configured in `package.json`.
