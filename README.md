# CookieFarmer (`_farming`)

**Next.js Credit & Cookie Farming Control Panel**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-black.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org/)

CookieFarmer (`_farming`) is a Next.js and Genkit AI web application designed to monitor credits, toggle automated farming sessions, manage cookie/XSRF tokens, and inspect system store info cards (CPU, RAM, and Disk).

---

## Features

- **Authentication**: Account registration and login backed by `/api/auth/login`, `/api/auth/register`, and `/api/auth/logout`.
- **Credits Dashboard**: Displays live credit counts with manual refresh and start/stop farming toggles (`/api/user/credits`, `/api/user/credits/start`, `/api/user/credits/stop`).
- **Token Update Form**: Update session cookie and XSRF tokens directly from the dashboard (`/api/user/update-tokens`).
- **Store Info Cards**: Displays available CPU, RAM, and Disk metrics via `/api/store-info`.
- **Genkit AI Setup**: Pre-configured Genkit flows in `src/ai/`.

---

## Tech Stack & Requirements

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **UI**: Tailwind CSS + Radix UI (`shadcn/ui` components)
- **AI**: `@genkit-ai/googleai` & `@genkit-ai/next`
- **Runtime**: Node.js 18+ and npm

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/lokeshpkz/_farming.git
   cd _farming
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   Add your required environment variables in `.env.local` before starting the app.

4. **Start development server**
   ```bash
   npm run dev
   ```

### Useful Scripts

- `npm run build` — Build for production.
- `npm start` — Run the production server.
- `npm run lint` — Run linter checks.
- `npm run typecheck` — Check TypeScript types.
- `npm run genkit:dev` — Start Genkit developer UI.

---

## Contributing & Security

- Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- For vulnerability reports, please follow [SECURITY.md](SECURITY.md).

## License

Licensed under the [MIT License](LICENSE).
