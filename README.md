# Secure Task Manager API

Simple Express API for task management with JWT authentication and Google OAuth.

## Features

- JWT signup/login
- Google OAuth login via Passport.js
- HTTP-only secure cookie storage for JWT
- Protected task routes: create, list, delete
- Input sanitization with `xss-clean` and `express-mongo-sanitize`
- Helmet security headers
- Rate limiting on login
- Centralized error handling

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npm run dev
   ```

## Routes

- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/logout`
- `GET /auth/google`
- `GET /auth/google/callback`
- `POST /tasks`
- `GET /tasks`
- `DELETE /tasks/:id`

## Notes

- Use a valid MongoDB URI in `.env`.
- In production, set `NODE_ENV=production` to enable secure cookies.
