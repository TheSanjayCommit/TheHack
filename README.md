# CyberGuard Intelligence (Frontend Only)

This build runs entirely in the browser:
- Data is generated client-side.
- Risk scores are computed heuristically on the client.
- Chat assistant calls Groq directly from the browser.

## Setup
1) Install Node.js LTS (includes npm)
2) In `TheHack/`:
```
cp .env.example .env   # on Windows, create .env manually
# Put your key:
# VITE_GROQ_API_KEY=your_groq_key_here
npm ci
npm run dev
```
Open the Vite URL (usually http://127.0.0.1:5173).

## Notes
- Add `VITE_GROQ_API_KEY` to `.env` for chat to work.
- The Recommendations tab includes the Security Co‑Pilot chat UI.
