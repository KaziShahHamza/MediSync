---
name: medisync-security
description: "Security review workflow for MediSync covering JWT auth middleware, user: req.userId ownership scoping, Zod validation, and secret hygiene."
---

# MediSync Security Audit

Check every backend and frontend change for:

1. **Route protection**: Every user-owned route in `server/routes/` uses `auth` (`server/middlewares/auth.js`).
2. **Ownership scoping**: Every Mongoose query/mutation on user-owned models filters by `user: req.userId` (never trust `req.body.user` or `req.params.userId`).
3. **Input validation**: Endpoints validate payloads with Zod (`server/middlewares/validate.js`) and sanitize/bound user inputs (`aiChatValidation.js`, `bloodRequestValidation.js`).
4. **Guest/public endpoints**: `/api/blood` routes enforce rate limits (`BloodRequestRateLimit`) and management token verification (`bloodRequestAuth.js`) without leaking private hashes (`+managementTokenHash`, `+requesterIpHash`).
5. **Secret hygiene**: Never commit `.env` files, API keys, or JWT secrets.
