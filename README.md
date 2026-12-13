# Srivathsan V — Developer Portfolio

A personal portfolio presenting my background, education, experience, technical toolkit, and software projects.

## Built with

- React 19 and TypeScript
- Vite
- Tailwind CSS
- Motion for interface animations
- Lucide React icons

## Featured projects

### 1. DOSTATOK — Personal Finance Management System (Completed)
**Role: Sole Developer | Independently Designed and Developed**  
An independently designed and developed full-stack application featuring a React + Vite frontend (deployed on Vercel), Java backend services and HttpServer layer (deployed on Render), JDBC repository layer, and SQLite database. Includes PBKDF2 password hashing, HTTP-only session management, record ownership checks, and modules for income, expenses, accounts, investments, assets, loans, and financial goals.

- Live demo: https://dostatok.vercel.app/
- Repository: https://github.com/srivathsan26/DOSTATOK

### 2. PCBMS — Personalized Community Banking Management System (Completed · O Grade)
An individual diploma final-year full-stack project built with React, Python, Django, MySQL, and REST APIs. Covers customer accounts, transactions, loans, credit card workflows, and role-based access (Field Officer, Customer Service Executive, Loan Officer, and Branch Manager).

- Live demo: https://pcbmsgraminconnect.vercel.app/
- Repository: https://github.com/srivathsan26/personalized-community-banking-management-system

### 3. Classory — AI-Powered Education Platform (Work in Progress)
An active personal project exploring an education platform combining learning management workflows with AI-powered capabilities and cloud deployment architecture.

- Repository: https://github.com/srivathsan26/Classory
- Status: Work in Progress — active personal build, not yet production-ready.

## Run locally

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/srivathsan26/Personal-Portfolio.git
cd Personal-Portfolio
npm install
npm run dev
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript no-emit check |
| `npx tsx --test src/utils/*.test.ts` | Run unit tests for utility logic |

## Project structure

- `src/data/` — structured portfolio data (`profile.ts`, `projects.ts`, `skills.ts`, `education.ts`, `experience.ts`)
- `src/utils/` — utility logic (`terminal.ts`, `filter.ts`) and unit tests
- `src/components/` — reusable interface components
- `public/` — static assets including `resume.pdf` and portrait imagery

## License

This repository is a personal portfolio. Unless a separate license file states otherwise, all rights are reserved by the repository owner.
