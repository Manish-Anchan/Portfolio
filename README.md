# Maneesh Anchan B | AI Engineering Portfolio

My portfolio brings together four projects in applied AI and Python backend development. I built it with Next.js and TypeScript so visitors can explore how each system works, inspect the code, and see what I measured.

[LinkedIn](https://www.linkedin.com/in/maneesh-anchan-b-9a8b35265/) · [GitHub](https://github.com/Manish-Anchan) · [Resume](public/Maneesh-Anchan-B.pdf)

## Selected work

| Project | What it does |
| --- | --- |
| [Ensemble](https://github.com/Manish-Anchan/Ensemble) | Turns PDF and EPUB books into audio dramas with distinct character voices and synchronized dialogue. |
| [NovaTech KnowledgeHub](https://github.com/Manish-Anchan/enterprise-rag-app) | Answers questions about company documents with source citations. [Try the demo](https://enterprise-rag-app.vercel.app/). |
| [GitPulse](https://github.com/Manish-Anchan/gitpulse) | Uses six MCP tools to explore a repository, inspect diffs, and trace changes through Git history. |
| [Email Agent](https://github.com/Manish-Anchan/EmailAgent) | Classifies incoming Gmail messages and drafts replies using conversation history for human review. |

## Explore the portfolio

Pick an example query in NovaTech, Ensemble, or GitPulse to follow a simulated execution path. Hover, tap, or use the keyboard to inspect each step, then follow the project link to the full write-up.

Scroll through Selected work to rotate between projects. Swipe, use the arrows, or select a project by name to jump directly to it. Open Project details for the case study or Details & benchmark for NovaTech. The curved WebGL carousel follows scroll progress and settles at the nearest project. It uses the original flat covers when WebGL is unavailable or reduced motion is enabled. Opening details pauses rotation. Use Back to carousel to resume from the same project. Scroll through Technical skills to see the network change shape across five skill groups, or select a group directly.

The NovaTech write-up includes an interactive comparison of vector search and FlashRank reranking. Across 90 synthetic queries, reranking put a relevant passage first for 78 queries, up from 72, and added 122 ms to average retrieval time. Switch between Hit Rate@1, @3, @5, and mean reciprocal rank to explore the trade-off.

## Run locally

Use Node.js 24 and npm. The diagrams and benchmark run locally without API keys or a database.

```bash
git clone https://github.com/Manish-Anchan/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

The site starts in light mode and remembers a visitor’s theme choice. The resume preview uses a local rendering of the single-page PDF. After replacing the PDF, refresh its preview with Poppler before building.

```bash
pdftoppm -scale-to 1900 -singlefile -png public/Maneesh-Anchan-B.pdf public/resume-preview
```

## Build and deploy

| Command | Purpose |
| --- | --- |
| `npm run check` | Check TypeScript types. |
| `npm run build` | Export the static site to `out/` and generate a Content Security Policy for each HTML page. |
| `node preview.mjs` | Create a standalone offline preview after building. |
| `npm audit --audit-level=moderate` | Check dependencies against the npm advisory registry. |

[vercel.json](vercel.json) configures Vercel to serve `out/` with security headers. The standalone preview is for local use only.

## Source guide

- [app/page.tsx](app/page.tsx) contains the page layout, introduction, and contact links.
- [app/Gallery.tsx](app/Gallery.tsx), [app/ProjectPrint.tsx](app/ProjectPrint.tsx), [app/Cylinder.tsx](app/Cylinder.tsx) and [app/ring.ts](app/ring.ts) handle navigation, illustrated covers, gestures and WebGL rendering.
- [app/Skills.tsx](app/Skills.tsx) controls the scroll-responsive skill groups. [app/network.ts](app/network.ts) draws the animated network.
- [app/projects.ts](app/projects.ts) holds project descriptions and repository links.
- [app/Signal.tsx](app/Signal.tsx) defines the interactive architecture diagrams.
- [app/Benchmark.tsx](app/Benchmark.tsx) contains the retrieval metrics and comparison chart.
- [app/style.css](app/style.css) defines both themes, responsive layouts, and motion preferences.
