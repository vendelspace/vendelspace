# Vendel Space

Monorepo. `apps/web` is the Next.js landing page and waitlist.

## Dev
```
npm install
cp apps/web/.env.example apps/web/.env.local   # fill in Telegram values
npm run dev
```

## Waitlist security
Origin allow-list, per-IP rate limit, zod validation, honeypot, 2KB body cap, security headers. The bot token is server-side only.
