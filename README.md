# DTS26 Registration Portal

**Digital Transformation Summit 2026** — Frontend Registration Flow

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **CSS Modules** (no Tailwind)
- **@aws-amplify/ui-react** primitives
- Google Fonts: Orbitron · Rajdhani · Inter

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with CTA |
| `/register` | Multi-part registration form |
| `/success` | Confirmation page |

## Brand Identity

| Token | Value |
|-------|-------|
| Background | `#0B1120` — Deep Midnight Navy |
| Primary | `#FDB813` — Tech Gold |
| Secondary | `#00D4FF` — Cyber Blue |
| Style | Glassmorphism, glowing borders, Orbitron font |

## Form Features

- First/Last Name, Age, Position (2-column grid)
- Gender toggle (Male / Female)
- Pass type radio (Full Summit / Single Day with day picker)
- Attendance toggle (Online / Offline)
- Organisation + category dropdown
- Identity switch: Servis Pass ID text input **or** Employee ID file upload with animated progress bar
- Gold pulse animation on "Complete Registration" button

## Notes

- `public/IMG-20260506-WA0032_2.jpg` is used as both the hero background and the DTS26 logo. Replace with separate assets as needed.
- No backend — form navigates to `/success` on submit.
- Amplify backend integration can be added via `amplify/` directory per the `amplify-next-template` pattern.
