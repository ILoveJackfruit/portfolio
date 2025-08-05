# 📸 Johanna Maria Dietz — Photography Portfolio

A minimalist, fast, content-managed portfolio site for a photographer. Built with Astro and Prismic, deployed on Cloudflare Pages.


<!-- @import "[TOC]" {cmd="toc" depthFrom=2 depthTo=6 orderedList=false} -->

<!-- code_chunk_output -->

- [🧠 Tech Overview](#-tech-overview)
- [🚀 Getting Started](#-getting-started)
- [⚙️ Commands](#️-commands)
- [📂 Project Structure](#-project-structure)
- [🔹 How It Works](#-how-it-works)
  - [📖 Content Management](#-content-management)
  - [🧠 Typing](#-typing)
  - [🖼️ Image Handling](#️-image-handling)
- [📦 Deployment (Cloudflare Pages)](#-deployment-cloudflare-pages)
- [👤 Author & Contact](#-author--contact)

<!-- /code_chunk_output -->



---

## 🧠 Tech Overview

| Area                  | Tooling                                                                   |
| --------------------- | ------------------------------------------------------------------------- |
| **Frontend**          | [Astro](https://astro.build/) (static site generator)                     |
| **CMS**               | [Prismic](https://prismic.io/) (headless, slice-based content management) |
| **Lightbox**          | [PhotoSwipe 5](https://photoswipe.com/) + dynamic captions plugin         |
| **Fluid Grid Layout** | [Masonry Layout](https://masonry.desandro.com/)                           |
| **Hosting**           | [Cloudflare Pages](https://pages.cloudflare.com/)                         |
| **Codegen**           | `prismic-ts-codegen` for typed CMS schemas                                |
| **Version Control**   | Git + GitHub                                                              |

---

## 🚀 Getting Started

```bash
git clone https://github.com/dietz-johanna-bit/portfolio.git
cd portfolio
npm install
npm run dev
```

Dev server runs at `http://localhost:4321`.

---

## ⚙️ Commands

| Script                  | Description                                        |
| ----------------------- | -------------------------------------------------- |
| `npm run dev`           | Starts local dev server with Prismic types         |
| `npm run build`         | Builds static site into `/dist`                    |
| `npm run preview`       | Previews the built site locally                    |
| `npm run prismic-types` | Re-generates TypeScript types from Prismic schemas |

---

## 📂 Project Structure

```
.
├── public/                 # Static assets (favicon, etc.)
├── src/
│   ├── components/         # Reusable UI and content slices
│   ├── layouts/            # Page layout shell (head, header, footer)
│   ├── modules/            # CMS client, helpers (e.g., Prismic integration)
│   ├── pages/              # Astro routes: /, /projects, /portraits, etc.
│   ├── styles/             # Global, reset, photoswipe CSS
│   ├── types.generated.ts  # Auto-generated Prismic types
├── astro.config.mjs        # Astro config
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔹 How It Works

### 📖 Content Management

- All content comes from Prismic.
- Uses **SliceZone architecture**, so components like `PhotoGrid` or `RichText` are slice-driven.

### 🧠 Typing

- Uses `prismic-ts-codegen` to auto-generate types for all custom types.
- Generated types live in `src/types.generated.ts`.

> Run `npm run prismic-types` any time you change Prismic schemas.

---

### 🖼️ Image Handling

- `asRichTextHTML()` handles rendering rich text and injects `<img>` tags.
- Lightbox (`PhotoSwipe`) is wired via `data-gallery`, `data-gallery-anchor`, and `data-gallery-item` attributes.
- Photos are loaded lazily and protected from right-click and drag.
- Image URLs are cleaned via `fullPhotoUrl()` and `thumbnailPhotoUrl()` to avoid unwanted compression (important for photographers).

---

## 📦 Deployment (Cloudflare Pages)

Deployment happens automatically whenever you push to the `main` branch of the GitHub repository.

Each published change done in Prismic will trigger a rebuild and redeploy of the site via a Cloudflare Pages webhook.

---

## 👤 Author & Contact

Site for [Johanna Maria Dietz](https://johannamariadietz.com).
Built & maintained with ❤️ by [Chris](https://kaisermann.me).
