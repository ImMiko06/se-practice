# Smart Campus Room Availability Checker

This is the SIS 06 code-based implementation. It checks a fictional Room A-101 request against fixed bookings B1 (10:00–11:00) and B2 (14:00–15:00). It does not save new bookings or contact a campus system.

## Run

Requirements: Node.js 18 or newer.

```sh
npm ci
npm test
npm run build
npm run dev
```

Open the local URL printed by Vite. The current time is a user-entered test value so the example is repeatable. Duration must be a positive whole number; requests over 120 minutes are rejected with actionable feedback.
