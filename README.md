# Pulvent Clone (Nexora)

A bilingual (English/Arabic) marketing website for a digital solutions studio, with server-side rendering.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?style=flat-square&logo=angular&logoColor=white)
![Angular SSR](https://img.shields.io/badge/Angular%20SSR-21-DD0031?style=flat-square&logo=angular&logoColor=white)
![ngx-translate](https://img.shields.io/badge/ngx--translate-18-2E7D32?style=flat-square)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)

## ✨ Features

- Language-prefixed routes (`/en`, `/ar`) with a resolver and language toggle, RTL support for Arabic
- Pages: Home, Services, Service detail, Care plans, Projects, Project detail, About and Contact
- Reusable sections: hero, stats strip, solutions, journey, results, partners, CTA band, contact
- Mega-menu navigation, top bar and floating WhatsApp button
- Count-up and scroll-reveal directives
- Content driven by i18n JSON files and a typed data file
- Server-side rendering with Express

## 🧰 Tech Stack

- Angular 21 with SSR (`@angular/ssr`), lazy-loaded standalone pages
- @ngx-translate/core, Express 5
- TypeScript, Vitest

## 🚀 Getting Started

```bash
npm install
npm start                     # ng serve, http://localhost:4200
npm run build                 # production build (browser + server)
npm run serve:ssr:pulvent-clone   # serve the SSR build after building
```

## 📁 Project Structure

```
src/app/
  core/       data (site-data), i18n (language service, resolver, loader)
  layout/     navbar, topbar, footer, language-toggle, whatsapp-fab
  pages/      home, services, care, projects, about, contact, ...
  sections/   hero, stats-strip, solutions, journey, results, ...
  shared/     directives (count-up, reveal), icon
src/assets/i18n/   en.json, ar.json
src/server.ts      Express SSR server
```

## 👤 Author

**Kyrillos Ibrahim** - Front-End Developer (Angular)

- GitHub: [kyrillosibrahim](https://github.com/kyrillosibrahim)
- LinkedIn: [Kyrillos Ibrahim](https://www.linkedin.com/in/kyrillos-ibrahim-259217255/)
