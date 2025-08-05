# 📸 Johanna Maria Dietz — Photography Portfolio

A minimalist, fast, content-managed portfolio site for a photographer. Built with Astro and Prismic, deployed on Cloudflare Pages.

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
├── .editorconfig
├── .gitignore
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
- Prismic content types:
  - `homepage`, `page`, `project`, `page_portraits`, `projects_page`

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

### 🧬 Routing

Astro's file-based routing is enhanced by dynamic Prismic routes:

- `/projects/[uid].astro` → Individual project pages
- `/[uid].astro` → Generic content pages
- Content-to-URL mapping is configured in `src/modules/prismic.ts` under `routes`

---

### 🚄 Custom Components

| Component         | Description                                          |
| ----------------- | ---------------------------------------------------- |
| `SliceZone.astro` | Orchestrates which component to render per slice     |
| `PhotoGrid.astro` | Renders responsive grid layout with lightbox         |
| `RichText.astro`  | Renders rich text from CMS using `Text.astro`        |
| `Text.astro`      | Styled wrapper for rich text, with semantic defaults |

---

## 📦 Deployment (Cloudflare Pages)

1. Set up the GitHub repo with Cloudflare Pages.
2. In Cloudflare:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Output directory: `dist`

3. Add required env vars for Prismic if needed (e.g., preview tokens).

---

## 🚜 Maintenance Notes

- **CMS Edits:** All content is managed on [Prismic](https://johanna.prismic.io/).
- **Style Tweaks:** Global styles live in `src/styles/`, mostly plain CSS.
- **New Pages:** Add Prismic docs and create a `[uid].astro` route if needed.
- **Image Issues?** Check if the Prismic image URL includes unwanted params (like `auto=compress`).

---

## 🚒 Troubleshooting

| Problem                      | Solution                                          |
| ---------------------------- | ------------------------------------------------- |
| Missing types                | Run `npm run prismic-types`                       |
| Prismic content not updating | Rebuild and redeploy                              |
| Lightbox not working         | Check DOM structure for `data-gallery-*` attrs    |
| Astro errors                 | Validate types, check for correct `uid` in routes |

---

## 👤 Author & Contact

Site for [Johanna Maria Dietz](https://johannamariadietz.com).
Built & maintained with ❤️ by a helpful dev friend.
