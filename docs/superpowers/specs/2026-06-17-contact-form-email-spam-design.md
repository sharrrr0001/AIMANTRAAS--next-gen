# Contact Form — Email Delivery & Spam Protection

**Date:** 2026-06-17
**Status:** Approved

## Overview

Make the existing `ContactForm.tsx` submit real data to Web3Forms (email delivery) and integrate Google reCAPTCHA v3 (score-based spam protection). The site is a static Vite + React build deployed on Hostinger — no backend is available, so all verification must happen server-side at Web3Forms.

## Target Email

`claudius.aimantraas@gmail.com` (already set as the email icon href in `Footer.tsx`)

---

## Architecture

**Files changed:**
- `src/components/ContactForm.tsx` — replace fake submission with real fetch + reCAPTCHA
- `.env` (new) — holds both API keys, never committed
- `.env.example` (new) — template for keys so teammates know what's needed
- `.gitignore` — verify `.env` is already ignored; add if missing

**No new packages.** Web3Forms is a plain `fetch` call. reCAPTCHA v3 is a script tag injected dynamically at runtime.

---

## Environment Variables

```
VITE_WEB3FORMS_KEY=<from web3forms.com>
VITE_RECAPTCHA_SITE_KEY=<from Google reCAPTCHA admin console>
```

Both are prefixed with `VITE_` so Vite exposes them to the client bundle.

---

## Data Flow

1. **Page load** — `useEffect` in `ContactForm` injects the reCAPTCHA v3 script into `<head>`:
   ```
   https://www.google.com/recaptcha/api.js?render=VITE_RECAPTCHA_SITE_KEY
   ```
   Cleaned up on unmount.

2. **User submits form** — `handleSubmit` fires after standard HTML5 validation (name, email, phone all required).

3. **Get reCAPTCHA token** — `await grecaptcha.execute(siteKey, { action: 'contact' })` runs invisibly and returns a one-time score token.

4. **POST to Web3Forms** — `fetch('https://api.web3forms.com/submit', { method: 'POST', ... })` with JSON body:
   ```json
   {
     "access_key": "VITE_WEB3FORMS_KEY",
     "subject": "New Application – AIMantraas",
     "name": "...",
     "email": "...",
     "phone": "...",
     "g-recaptcha-response": "<token>"
   }
   ```

5. **Server-side verification** — Web3Forms verifies the token against Google's API using their own secret key. If the score is below threshold (default 0.5), the submission is rejected and no email is sent.

6. **UI response:**
   - Success → existing `submitted = true` state (shows the success card)
   - Error (network failure, bad score, invalid key) → `error` state shows an inline red message below the submit button

---

## Component State Changes

Current state:
```ts
const [form, setForm] = useState({ name: '', email: '', phone: '' });
const [submitted, setSubmitted] = useState(false);
const [loading, setLoading] = useState(false);
```

Added:
```ts
const [error, setError] = useState<string | null>(null);
```

Error is cleared on each new submission attempt.

---

## TypeScript

`window.grecaptcha` is untyped by default. A minimal local interface is declared at the top of `ContactForm.tsx` — no `@types` package required:

```ts
declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}
```

---

## Error Handling

| Scenario | Behaviour |
|---|---|
| reCAPTCHA script fails to load | `execute` throws → caught → show error message |
| reCAPTCHA score too low | Web3Forms returns non-success → show error message |
| Network failure (fetch throws) | Caught in try/catch → show error message |
| Web3Forms returns `success: false` | Show error message |
| All fields empty | HTML5 `required` prevents submit |

Error message shown to user: `"Something went wrong. Please try again or email us directly."`

---

## Pre-implementation Setup (user must do once)

1. **Web3Forms key** — go to [web3forms.com](https://web3forms.com), enter `claudius.aimantraas@gmail.com`, receive free access key via email
2. **reCAPTCHA site key** — go to [google.com/recaptcha/admin](https://www.google.com/recaptcha/admin), create a v3 site, add the Hostinger domain (and `localhost` for local dev), copy the **site key** (not the secret key)
3. Create `.env` at project root with both values

---

## What Does NOT Change

- Form fields (Name, Email, Phone) — unchanged
- Visual design and animations — unchanged
- Success state UI — unchanged
- All other components — untouched
