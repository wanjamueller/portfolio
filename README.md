<div align="center">

# 👋 Hi, I'm Wanja Mueller

### Frontend Developer · Based in Berlin

My personal portfolio, hand-crafted with Angular: torn paper, stickers, polaroids and a few little surprises along the way.

[![Live site](https://img.shields.io/badge/Live-wanjamueller.de-FF6B35?style=for-the-badge)](https://wanjamueller.de)

![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)
![ngx-translate](https://img.shields.io/badge/i18n-EN%20%7C%20DE-4CAF50?style=flat-square)

</div>

---

## ✨ About this project

This portfolio is more than a list of projects. It's meant to feel like a scrapbook: hand-drawn lines, ripped paper edges and stickers that want to be peeled off. Behind the playful look sits a clean, modern Angular codebase.

## 🧩 Highlights

- 🌍 **Two languages:** switch between English and German at any time. Your choice is remembered for your next visit.
- 📱 **Fully responsive:** designed from 320px phones up to large desktop screens.
- 🏷️ **Interactive details:** peelable stickers, a "Hello World" button that introduces me, and an animated job title.
- 📬 **Working contact form:** live validation, a spam trap for bots, and clear feedback after sending.
- 🗂️ **Project detail pages:** every project has its own page with a description, tech stack and links.
- ♿ **Accessible:** semantic HTML, keyboard navigation and screen-reader labels.
- ⚖️ **Legal pages:** imprint and privacy policy, also available in both languages.

## 🛠️ Built with

| Area | Tools |
|---|---|
| Framework | Angular 22 (standalone components, signals) |
| Language | TypeScript |
| Styling | SCSS with shared variables, mixins and fluid `clamp()` sizes |
| Translations | ngx-translate |
| Dialogs | Angular CDK |
| Forms | Angular Reactive Forms with custom validators |
| Contact backend | PHP mailer script |
| Design | Figma |

## 🚀 Featured projects

| Project | Description | Links |
|---|---|---|
| **Join** | Kanban-style task manager built in a team of four, with drag-and-drop board, contacts and login. Angular + Supabase. | [Live](https://join.wanjamueller.com) · [Code](https://github.com/wanjamueller/join) |
| **El Pollo Loco** | Jump-and-run browser game built with plain JavaScript and the HTML5 canvas, using object-oriented programming. | [Live](https://pollo.wanjamueller.com) · [Code](https://github.com/wanjamueller/el_pollo_loco) |

## 💻 Run it locally

You'll need [Node.js](https://nodejs.org/) (LTS) and npm.

```bash
git clone https://github.com/wanjamueller/portfolio.git
cd portfolio
npm install
npm start
```

The site opens automatically at `http://localhost:4200/`.

To create a production build:

```bash
npm run build
```

The finished files end up in `dist/portfolio/browser/`, ready to upload to any web server.

## 📁 Project structure

```
src/app/
├── layout/
│   ├── header/          # navigation, burger menu
│   ├── main/            # hero, about, skills, projects, references, contact
│   ├── footer/
│   ├── imprint/
│   └── privacy/
├── shared/              # language toggle
└── interfaces/          # TypeScript types
public/
├── assets/              # images, fonts, shared styles
└── i18n/                # en.json, de.json
api/
└── contact.php          # sends the contact form by email
```

## 🤝 Let's connect

I'm open to new opportunities, on-site in Berlin or remote. Say hi through the contact form on **[wanjamueller.de](https://wanjamueller.de)**.

<div align="center">

Made with ☕ and a lot of curiosity in Berlin.

</div>
