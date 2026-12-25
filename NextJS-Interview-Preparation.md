# Next.js — Complete Interview Preparation Guide

One single file for full Next.js preparation, written in simple Indian English (easy to read, professional to present), arranged as a **linear learning path** — start reading from the top and, by the end, you can answer senior-level questions on routing, Server Components, caching and deployment.

Every section follows the same format:

- **Definition** — the exact line you can speak in an interview.
- **Deep dive** — how the thing really works, step by step.
- **Key points** — what matters and why.
- **Code** — a small but complete example using **JavaScript (`.js` / `.jsx`) files**, not TypeScript, with the exact file path shown.
- **Diagram** — an ASCII diagram or flowchart showing the internal flow.
- **Reference links** — official docs for deeper reading.
- A **back-to-contents link** at the end of every section.

Version note (very important for interviews): this guide is aligned to the **Next.js 15 → 16 App Router era** — Turbopack as the default bundler, async request APIs (`cookies()`, `params`, `searchParams`), `fetch` uncached by default, GET Route Handlers dynamic by default, opt-in **Cache Components** with the `'use cache'` directive, and middleware moving to the `proxy.js` convention. Whenever you answer a caching question in an interview, **say the version first** — defaults changed between 14, 15 and 16, and interviewers specifically check whether you know that.

All code in this file is JavaScript:
- route files: `page.jsx`, `layout.jsx`, `loading.jsx`, `error.jsx`, `not-found.jsx`, `route.js`, `template.jsx`
- config: `next.config.js`, `proxy.js`
- components: plain `.jsx` files

---

## How To Use This File

1. **First pass (learning):** read Phase 1 to Phase 9 in order; each phase builds on the previous one.
2. **Second pass (revision):** read only the Definition line and the diagram of every section.
3. **Interview week:** read PART 10 (glossary), PART 11 (best practices), PART 12 (common mistakes) and PART 13 (60 interview questions with answers).
4. All internal links are clickable (open this file in VS Code preview with `Ctrl+Shift+V`).
5. This file assumes you know React — every React concept referenced here is explained in [React-Interview-Preparation.md](React-Interview-Preparation.md) in this workspace.

---

## Learning Path Map

| Phase | PART | What you will be able to explain after it |
|---|---|---|
| Phase 1 | [PART 1: FOUNDATIONS](#part-1-foundations) | What Next.js is, React vs Next.js, project structure, all rendering strategies (CSR/SSR/SSG/ISR) |
| Phase 2 | [PART 2: ROUTING WITH THE APP ROUTER](#part-2-routing-with-the-app-router) | File conventions, layouts, dynamic routes, loading/error UI, navigation |
| Phase 3 | [PART 3: RENDERING AND DATA FETCHING](#part-3-rendering-and-data-fetching) | Server vs Client Components, fetch patterns, streaming, static vs dynamic, ISR |
| Phase 4 | [PART 4: CACHING](#part-4-caching) | The four cache layers, fetch options, Cache Components and use cache, revalidation |
| Phase 5 | [PART 5: MUTATIONS AND SERVER WORK](#part-5-mutations-and-server-work) | Server Actions, useActionState forms, Route Handlers, proxy.js middleware |
| Phase 6 | [PART 6: ASSETS AND SEO](#part-6-assets-and-seo) | Metadata API, next/image, next/font, scripts, sitemap and robots |
| Phase 7 | [PART 7: STATE AND AUTH](#part-7-state-and-auth) | Client state in a server-first app, URL state, auth patterns |
| Phase 8 | [PART 8: RUNTIMES AND DEPLOYMENT](#part-8-runtimes-and-deployment) | Node vs Edge runtime, env vars, deployment models |
| Phase 9 | [PART 9: PERFORMANCE AND ADVANCED](#part-9-performance-and-advanced) | Perf checklist, Partial Prerendering, hydration errors, testing, Pages Router migration |
| Final | [PART 10 to PART 14](#part-10-must-know-terms-glossary) | Glossary, best practices, common mistakes, 60 interview questions, revision card |

---

## Table of Contents

**PART 1: FOUNDATIONS**
- [1. What is Next.js](#1-what-is-nextjs)
- [2. React vs Next.js](#2-react-vs-nextjs)
- [3. Project Structure and File Conventions](#3-project-structure-and-file-conventions)
- [4. Rendering Strategies Overview](#4-rendering-strategies-overview)
- [5. Creating and Running a Next.js App](#5-creating-and-running-a-nextjs-app)

**PART 2: ROUTING WITH THE APP ROUTER**
- [6. App Router Basics](#6-app-router-basics)
- [7. Layouts Pages and Templates](#7-layouts-pages-and-templates)
- [8. Dynamic Routes and Async Params](#8-dynamic-routes-and-async-params)
- [9. Route Groups and Private Folders](#9-route-groups-and-private-folders)
- [10. Loading UI and Suspense](#10-loading-ui-and-suspense)
- [11. Error UI and Not Found](#11-error-ui-and-not-found)
- [12. Navigation with Link and useRouter](#12-navigation-with-link-and-userouter)
- [13. Parallel and Intercepting Routes](#13-parallel-and-intercepting-routes)
- [14. Route Segment Config](#14-route-segment-config)

**PART 3: RENDERING AND DATA FETCHING**
- [15. Server Components](#15-server-components)
- [16. Client Components and the use client Boundary](#16-client-components-and-the-use-client-boundary)
- [17. Composing Server and Client Components](#17-composing-server-and-client-components)
- [18. Data Fetching in Server Components](#18-data-fetching-in-server-components)
- [19. Client Side Fetching](#19-client-side-fetching)
- [20. Streaming SSR and Suspense](#20-streaming-ssr-and-suspense)
- [21. Static vs Dynamic Rendering](#21-static-vs-dynamic-rendering)
- [22. Incremental Static Regeneration](#22-incremental-static-regeneration)

**PART 4: CACHING**
- [23. The Four Caching Layers](#23-the-four-caching-layers)
- [24. Fetch Caching Options](#24-fetch-caching-options)
- [25. Cache Components and use cache](#25-cache-components-and-use-cache)
- [26. Revalidation with revalidateTag and revalidatePath](#26-revalidation-with-revalidatetag-and-revalidatepath)
- [27. Dynamic APIs cookies headers searchParams](#27-dynamic-apis-cookies-headers-searchparams)

**PART 5: MUTATIONS AND SERVER WORK**
- [28. Server Actions](#28-server-actions)
- [29. Forms with useActionState and useFormStatus](#29-forms-with-useactionstate-and-useformstatus)
- [30. Optimistic Updates](#30-optimistic-updates)
- [31. Route Handlers](#31-route-handlers)
- [32. Middleware and proxy.js](#32-middleware-and-proxyjs)

**PART 6: ASSETS AND SEO**
- [33. Metadata API](#33-metadata-api)
- [34. next/image](#34-nextimage)
- [35. next/font](#35-nextfont)
- [36. next/script and Third Party Scripts](#36-nextscript-and-third-party-scripts)
- [37. Static Assets and the Public Folder](#37-static-assets-and-the-public-folder)
- [38. Sitemap Robots and Manifest](#38-sitemap-robots-and-manifest)

**PART 7: STATE AND AUTH**
- [39. State Management in Next.js](#39-state-management-in-nextjs)
- [40. Authentication Patterns](#40-authentication-patterns)

**PART 8: RUNTIMES AND DEPLOYMENT**
- [41. Node Runtime vs Edge Runtime](#41-node-runtime-vs-edge-runtime)
- [42. Environment Variables and Deployment Models](#42-environment-variables-and-deployment-models)

**PART 9: PERFORMANCE AND ADVANCED**
- [43. Performance Checklist](#43-performance-checklist)
- [44. Partial Prerendering](#44-partial-prerendering)
- [45. Hydration Errors and Fixes](#45-hydration-errors-and-fixes)
- [46. Testing Next.js Apps](#46-testing-nextjs-apps)
- [47. Config Options and Migrating from Pages Router](#47-config-options-and-migrating-from-pages-router)

**REFERENCE SECTIONS**
- [PART 10: MUST-KNOW TERMS GLOSSARY](#part-10-must-know-terms-glossary)
- [PART 11: BEST PRACTICES](#part-11-best-practices)
- [PART 12: COMMON MISTAKES](#part-12-common-mistakes)
- [PART 13: INTERVIEW QUESTIONS WITH ANSWERS](#part-13-interview-questions-with-answers)
- [PART 14: LAST-MINUTE REVISION CARD](#part-14-last-minute-revision-card)
- [Sources](#sources)

---

# PART 1: FOUNDATIONS

## 1. What is Next.js

**Definition:** Next.js is a full-stack React framework (created by Vercel) that gives you everything React deliberately leaves out — file-based routing, server rendering, data-fetching conventions, bundling, image and font optimization, and a deployment model — so that you can build complete production web apps without stitching those pieces together yourself.

**Deep dive — why it exists**
- Pure React (with Vite) makes an excellent **single-page app**, but out of the box that app has three big problems: the browser must download your JavaScript before anything meaningful appears (blank page initially), search engine bots may not execute your JS well enough to read your content (weak SEO by default), and there is no standard place to put server-side code (DB access, secrets) — everything runs in the browser.
- Next.js fixes these by moving rendering decisions to the **server**: your React components can run on the server, produce real HTML, and only the interactive parts get shipped to the browser. Plus, the folder structure itself becomes your router, and API endpoints live in the same project.
- It is "full-stack" because one repository holds your UI (React), your backend endpoints (`route.js` Route Handlers), and server-side mutations (Server Actions).

**Key points**
- React = **library** for UI; Next.js = **framework** around React that supplies routing, rendering strategies, backend endpoints, optimization and deployment conventions.
- Two routers in Next.js history: the old **Pages Router** (`pages/` folder, legacy, still supported) and the modern **App Router** (`app/` folder, built on React Server Components). This guide targets the App Router only.
- Current era (as of this writing, late 2026): **Next.js 16.x** — Turbopack is the default bundler, caching is opt-in through Cache Components and `'use cache'`, middleware is configured via the `proxy.js` convention, and request APIs like `cookies()` are asynchronous.
- Interview one-liner: *"React renders your UI; Next.js decides where and when that rendering happens — server, build-time cache, or browser."*

**Diagram — where Next.js sits**

```
        +----------------------------------------------+
        |                  Next.js app                  |
        |  +-----------------------------------------+ |
        |  | React (components, hooks, JSX)          | |  <- you still write React
        |  +-----------------------------------------+ |
        |   routing via app/ folders                  |
        |   rendering: static / SSR / ISR / streaming |
        |   data conventions: fetch in server comps   |
        |   backend: route.js handlers + actions       |
        |   assets: next/image, next/font, metadata   |
        |   caching layers + revalidation             |
        |   deploy model (Vercel / self-host)         |
        +----------------------------------------------+
 React alone = engine. Next.js = engine + full car + GPS + service plan.
```

**Reference:** [Next.js docs](https://nextjs.org/docs), [Next.js 16 announcement](https://nextjs.org/blog/next-16)

[↑ Back to Table of Contents](#table-of-contents)

---

## 2. React vs Next.js

**Definition:** React is a library for building component-based UIs where rendering happens client-side by default, while Next.js is a framework wrapping React that adds routing, server-first rendering strategies, data conventions and production tooling — the interview line is: "React renders your UI; Next.js decides where and when that rendering happens."

**Deep dive — how the same button behaves in both**

```
 REACT + VITE (CSR by default):
 browser downloads index.html (almost empty)
      -> downloads bundle.js
      -> React builds the page inside the browser
      -> only NOW the user sees content
 (data fetching also happens in the browser: your API keys,
  loading spinners and empty states are all visible to the user)

 NEXT.JS (server-first):
 user requests /products
      -> Next server (or build output) already has the HTML
         for that route (rendered from React components)
      -> browser receives real content HTML immediately
      -> small JS chunks hydrate the interactive islands only
      -> data was fetched on the server: DB credentials and
         API secrets never reach the browser
```

**Key points — comparison table**

| Concern | React (library) | Next.js (framework) |
|---|---|---|
| Routing | add React Router yourself | file-based routing in `app/` |
| Default rendering | client-side | server-first: static, SSR, ISR, streaming |
| Data fetching | your choice (effects, TanStack Query) | `await fetch` directly inside async Server Components |
| Backend | none | `route.js` Route Handlers + Server Actions |
| SEO / metadata | manual setup | Metadata API, per-route `<title>`/`<meta>` |
| Image/font optimization | manual | `next/image`, `next/font` built-in |
| Bundler | Vite etc. | Turbopack (default) |
| Deployment | any static host or Node host | Vercel-first, also self-host/Docker |

- Neither is "better" universally: an internal dashboard with no SEO needs can happily remain React+Vite; anything public-facing, content-heavy, or needing server secrets belongs in Next.js.
- Mental model to repeat in interviews: **per route**, Next.js picks how React renders — statically at build, dynamically per request, or cached and revalidated in between.

**Reference:** [Next.js — App Router introduction](https://nextjs.org/docs/app/getting-started)

[↑ Back to Table of Contents](#table-of-contents)

---

## 3. Project Structure and File Conventions

**Definition:** A Next.js App Router project is organized by convention rather than configuration: the `app/` directory converts folders and special files (`page`, `layout`, `loading`, `error`, `not-found`, `route`, `template`, `default`) into routes and UI boundaries automatically, `public/` serves static files as-is, and root-level files like `next.config.js` and `proxy.js` configure behaviour.

**Deep dive — what each special filename means**

| File | What it creates | Runs where |
|---|---|---|
| `page.jsx` | the UI of one route (required to make a folder routable) | server by default |
| `layout.jsx` | shared wrapping UI for a segment and its children; **stays mounted** across navigation inside the segment | server by default |
| `template.jsx` | like layout, but **re-created** on every navigation into the segment | server by default |
| `loading.jsx` | automatic Suspense fallback for the segment | can be server |
| `error.jsx` | error boundary for the segment (must be a Client Component) | client |
| `global-error.jsx` | boundary for failures in the root layout itself | client |
| `not-found.jsx` | UI for unmatched paths / `notFound()` calls | server |
| `route.js` | HTTP endpoint (API) for the path — replaces the idea of an `api` folder from Pages Router | server |
| `default.jsx` | fallback UI for a parallel-route slot with no matching page | server |

**Key points**
- Folders are for **organization**; only folders containing a `page` (or `route`) become publicly reachable URLs.
- Co-location is welcome: keep `Button.jsx`, tests and helpers next to the route files — they do not become routes.
- Route file names are reserved: you cannot name a random component `page.jsx` inside `app/` and expect it to stay private.
- Root-level extras: `public/` for static assets, `next.config.js` for config, `proxy.js` for middleware (Next 16 convention), and `package.json` scripts (`dev`, `build`, `start`).

**Diagram**

```
my-app/
 ├ app/                         # routing + UI conventions
 │   ├ layout.jsx               # root layout (required, contains <html>)
 │   ├ page.jsx                 # route: /
 │   ├ globals.css
 │   ├ about/page.jsx           # route: /about
 │   ├ blog/[slug]/page.jsx     # dynamic route: /blog/:slug
 │   ├ blog/[slug]/loading.jsx  # Suspense fallback for that segment
 │   └ api/users/route.js        # endpoint: GET /api/users
 ├ public/                      # served at "/" as-is (favicon.svg, images)
 ├ proxy.js                     # Next 16 middleware convention
 ├ next.config.js
 └ package.json
```

**Reference:** [Next.js — Project Structure](https://nextjs.org/docs/app/api-reference/file-conventions)

[↑ Back to Table of Contents](#table-of-contents)

---

## 4. Rendering Strategies Overview

**Definition:** Next.js can produce a page's HTML at four different moments — statically at build time (SSG), on the server per request (SSR), statically at build and then re-generated in the background on a timer or on demand (ISR), or rendered fully in the browser (CSR) — and in the App Router the static/dynamic choice happens **per route**, decided by what the route's data and APIs need.

**Deep dive — the four strategies, one analogy**

Socho ek restaurant menu card ki printing:
- **CSR (client-side rendering):** customer ko khaali plate di jati hai, aur poora menu customer ke ghar ke printer mein print hota hai (browser). Sabse flexible, par pehle customer ko printer (JS bundle) milna zaroori hai — sabse slow first paint.
- **SSG (static site generation):** poori menu raat bhar pehle hi print karke store mein rakh li gayi — koi bhi customer aaye, ready card mil jata hai (CDN se serve, fastest). Content sabke liye same ho tab perfect.
- **SSR (server-side rendering):** har customer ke aane par kitchen fresh menu print karta hai — personalization possible (us customer ka naam, uska cart), par har visit pe server kaam karta hai.
- **ISR (incremental static regeneration):** ready printed menu serve karo, aur background mein nayi edition print hoti rehti hai — customer ko kabhi wait nahi karna padta, content bhi purana nahi rehta.

**Key points**
- **Static (SSG):** HTML generated once at build. Fastest, cacheable on CDN. Ideal: marketing pages, docs, blog posts known at build time.
- **Dynamic (SSR):** HTML rendered per request. Needed when data depends on the request — cookies, logged-in user, headers, per-second freshness.
- **ISR:** static output plus background refresh — time-based (`revalidate = 60`) or on-demand (`revalidateTag`) — static speed with fresh data. ([Section 22](#22-incremental-static-regeneration))
- **CSR:** a component ships to the browser and renders there — inside the App Router this happens at the component level (Client Components), not as the page-level default.
- Interview framing: ask for every route — *"Where and when does this HTML get produced?"* Build time → static. Request time → dynamic. Build-plus-background → ISR. Browser → client.

**Diagram**

```
                      REQUEST for a route arrives
                                 |
            was this route prerendered at BUILD time?
              | static (SSG)                     | no
              v                                   v
   serve cached HTML / RSC payload       server renders HTML per
   from CDN (fastest)                    request (SSR + streaming)
              |                                   |
   stale-while-revalidate needed?        does it need cached, refreshable
   (ISR: rebuild in background,         data? -> tag/revalidate it too
    next request gets fresh copy)
              |
   CSR is orthogonal: a Client Component still hydrates into
   whichever server-produced HTML shell was delivered above.
```

**Reference:** [Next.js — Rendering](https://nextjs.org/docs/app/getting-started/partial-prerendering)

[↑ Back to Table of Contents](#table-of-contents)

---

## 5. Creating and Running a Next.js App

**Definition:** New Next.js apps are created with `create-next-app` (choose JavaScript or TypeScript; Tailwind, ESLint and App Router defaults are offered), developed with hot reload using `next dev` (Turbopack by default), and shipped as an optimized production build using `next build` followed by `next start`.

**Deep dive — the commands and what they do**
- `npx create-next-app@latest my-app` — scaffolds the project; pick **JavaScript** when asked for the language to match every example in this file (`app/page.jsx`, etc.).
- `npm run dev` — local dev server at `http://localhost:3000` with instant hot reload (Fast Refresh keeps component state while editing).
- `npm run build` — production build: prerendering static routes, code-splitting, minification, and (on Next 16) Turbopack bundling.
- `npm run start` — runs the built output as a Node server (self-host mode); on Vercel you just push to Git instead.

**Key points**
- `.jsx` for UI files, `.js` for route handlers/config — file naming decides how the bundler treats them.
- The root layout (`app/layout.jsx`) is **mandatory** and is the only component that owns `<html>` and `<body>`.
- JavaScript projects skip all the TypeScript types you see in older tutorials — props arrive as plain objects, so keep your own validation discipline for data from users.

**Code — the two files every app begins with**

```jsx
// app/layout.jsx  (root layout — required)
import "./globals.css";

export const metadata = {
  title: "My App",
  description: "Learning Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

```jsx
// app/page.jsx  (route "/")
export default function Home() {
  return <h1>Namaste from Next.js</h1>;
}
```

**Reference:** [Next.js — Installation](https://nextjs.org/docs/app/getting-started/installation)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 2: ROUTING WITH THE APP ROUTER

## 6. App Router Basics

**Definition:** The App Router is Next.js's modern routing system in which routes are defined purely by the `app/` directory structure: any folder that contains a `page.jsx` produces a route at that folder's path, nested folders nest routes, and no separate route-registration code exists anywhere in the project.

**Deep dive — the mapping rule**
- Route URL = folder path from `app/` with the `app/` prefix removed. `app/dashboard/page.jsx` → `/dashboard`. `app/dashboard/settings/page.jsx` → `/dashboard/settings`.
- A folder with no `page.jsx` is **not** routable — its only jobs are grouping, holding layouts, and co-locating components. This is why you can keep private components next to routes safely.
- Nested folders also imply **nested rendering**: each level may add a `layout.jsx`, and the page renders inside every enclosing layout — the page is like the innermost doll of a Russian-doll set.
- Navigation between routes is a **client-side transition**: Next streams the new route's RSC payload and swaps the UI without a full document reload, while shared layouts stay mounted ([Section 7](#7-layouts-pages-and-templates)).
- The router is built on React Server Components: layout/page modules are server code by default and only files carrying `"use client"` join the browser bundle ([Section 15](#15-server-components), [Section 16](#16-client-components-and-the-use-client-boundary)).
- The older **Pages Router** (`pages/index.jsx` style) still exists for legacy apps; know its name, but write new code in `app/` ([Section 47](#47-config-options-and-migrating-from-pages-router)).

**Diagram**

```
 app/                        resulting URL
 ├── page.jsx                /
 ├── about/page.jsx          /about
 └── shop/
     ├── page.jsx            /shop
     └── [category]/
         ├── page.jsx        /shop/:category
         └── layout.jsx      wraps ONLY this segment
```

**Code**

```jsx
// app/about/page.jsx
export default function AboutPage() {
  return (
    <main>
      <h1>About us</h1>
      <p>We build things with Next.js.</p>
    </main>
  );
}
```

**Reference:** [Next.js — Pages and Layouts](https://nextjs.org/docs/app/getting-started/layouts-and-pages)

[↑ Back to Table of Contents](#table-of-contents)

---

## 7. Layouts Pages and Templates

**Definition:** A layout (`layout.jsx`) is shared wrapping UI for an entire segment that **keeps its state mounted across navigations** between that segment's pages; a page (`page.jsx`) is the leaf UI of exactly one route; and a template (`template.jsx`) behaves like a layout but re-mounts fresh on every navigation into the segment.

**Deep dive — why layouts exist and how persistence works**
- Without layouts you would repeat `<Navbar/>` and sidebars in every page file. Layouts let each segment declare its frame once, and every page under it renders inside the layout's `children` slot.
- Because navigation only swaps the **page-level** output, the layout component instance **stays mounted** — client state inside it (an open mobile menu, a scroll position widget, a dark-mode toggle) survives route changes. This is the single biggest practical difference from Pages Router, where `pages/_app.jsx` re-rendered far more eagerly.
- A template deliberately gives up that persistence: moving from page A to page B within the segment **unmounts and remounts** the wrapper — perfect for entry animations, per-visit `useEffect` resets, or analytics ping-per-view.
- Layouts may be **async** and fetch their own data server-side (a nav badge count, for example), and that fetch participates in the segment's caching rules ([PART 4](#part-4-caching)).
- The root layout is special: mandatory, must render `<html>`/`<body>`, and the only place for truly global CSS and providers.

**Diagram**

```
 navigating /blog/post-1 -> /blog/post-2:

 app/blog/layout.jsx   [ STAYS MOUNTED — navbar state preserved ]
        +-- <Nav/> (client menu open state, scroll etc. kept)
        +-- template.jsx [ RE-CREATED on every navigation ]
              +-- page.jsx [ a fresh instance per route visit ]

 layout   = persistent frame
 template = per-visit wrapper (remounts)
 page     = the changing content
```

**Code**

```jsx
// app/dashboard/layout.jsx
export default function DashboardLayout({ children }) {
  return (
    <section className="dash-frame">
      <h2>Dashboard frame (persists across dashboard pages)</h2>
      {children}
    </section>
  );
}
```

```jsx
// app/dashboard/page.jsx
export default function DashboardPage() {
  return <p>Stats overview</p>;
}

// app/dashboard/settings/page.jsx
export default function SettingsPage() {
  return <p>Settings screen</p>;
}

// app/dashboard/template.jsx  — remounts per navigation in this segment
export default function DashboardTemplate({ children }) {
  return <div className="fade-in">{children}</div>;
}
```

**Reference:** [Next.js — Layouts and Templates](https://nextjs.org/docs/app/api-reference/file-conventions/layout)

[↑ Back to Table of Contents](#table-of-contents)

---

## 8. Dynamic Routes and Async Params

**Definition:** A dynamic route segment is declared with a bracket-named folder (`[slug]`, `[id]`) so one page file serves many URLs, with the matched value delivered through the `params` prop — which since Next.js 15 is a **Promise** you must `await` — while `generateStaticParams` lists the known values so they can be prerendered at build time.

**Deep dive — bracket syntax and the params lifecycle**
- `[id]` matches exactly one segment (`/shop/42` → `id = "42"`).
- `[...slug]` (catch-all) matches any remaining depth: `/docs/a/b/c` → `slug = ["a","b","c"]`.
- `[[...slug]]` (optional catch-all) also matches the bare base path (`/docs` → `slug = undefined`).
- Inside the page you receive `params`; in Next 15+ you `await` it (or unwrap with `React.use()`), because the router treats request-time inputs uniformly as async — the same pattern as `cookies()` and `searchParams` ([Section 27](#27-dynamic-apis-cookies-headers-searchparams)).
- `generateStaticParams` runs at **build time**, returning an array like `[{ params: { slug: "hello" } }, ...]`; each returned combination becomes a prerendered static page, and unknown values render on demand.
- Values arriving from URLs are **strings** — convert with `Number(id)` before numeric use.
- Missing data? Call `notFound()` and Next renders the nearest `not-found.jsx` ([Section 11](#11-error-ui-and-not-found)).

**Diagram**

```
 request /blog/how-next-works
        |
 app/blog/[slug]/page.jsx matches; slug = "how-next-works"
        |
 const { slug } = await params        (async since Next 15)
        |
 did generateStaticParams list this slug at build time?
    | yes -> prerendered output served (static / ISR fresh)
    | no  -> rendered on demand (dynamic path)
        |
 data not found -> notFound() -> not-found.jsx UI
```

**Code**

```jsx
// app/blog/[slug]/page.jsx
async function getPost(slug) {
  const res = await fetch(`https://api.example.com/posts/${slug}`);
  if (!res.ok) return null;
  return res.json();
}

export async function generateStaticParams() {
  const posts = await fetch("https://api.example.com/posts").then((r) => r.json());
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({ params }) {
  const { slug } = await params;          // async request API
  const post = await getPost(slug);

  if (!post) notFound();                  // renders not-found.jsx

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
}
```

**Reference:** [Next.js — Dynamic Routes](https://nextjs.org/docs/app/getting-started/layouts-and-pages#dynamic-routes)

[↑ Back to Table of Contents](#table-of-contents)

---

## 9. Route Groups and Private Folders

**Definition:** Route groups are folders wrapped in parentheses — `(marketing)` — that organize the tree and can attach their own layouts **without appearing in the URL**, while private folders prefixed with an underscore — `_components` — are removed from routing entirely and exist purely for co-locating internal code.

**Deep dive — when you genuinely need each**
- Use a **route group** when several routes share a shell you do not want in the URL: `(admin)/layout.jsx` can give `/users` and `/settings` an admin chrome without forcing paths like `/admin/users`.
- Groups also unlock **multiple root layouts**: two top-level groups can each own a root `layout.jsx` with their own `<html>` (say, a marketing site and an app console in one repo); note each group then needs its own `page.jsx` for `/`.
- Use an **underscore folder** for anything private next to routes — components, helpers, tests — guaranteed non-routable even though it lives inside `app/`.
- Ordering nuance: `(group)` folders nest layouts outward, so deep groups compose multiple wrappers in the same nesting order.

**Diagram**

```
 app/
 ├── (marketing)/            # group name NEVER appears in URLs
 │   ├── layout.jsx          # marketing shell only
 │   ├── page.jsx            # -> /
 │   └── about/page.jsx      # -> /about
 ├── (shop)/
 │   ├── layout.jsx          # shop shell only
 │   └── cart/page.jsx       # -> /cart
 └── _components/            # NOT routable — co-location only
       └── Button.jsx
```

**Code**

```jsx
// app/(admin)/layout.jsx — admin shell for grouped routes
export default function AdminLayout({ children }) {
  return (
    <div className="admin">
      <aside>Admin sidebar</aside>
      {children}
    </div>
  );
}
```

```jsx
// app/(admin)/users/page.jsx — reachable at /users (group hidden)
export default function UsersPage() {
  return <h2>Users management</h2>;
}
```

**Reference:** [Next.js — Route Groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups)

[↑ Back to Table of Contents](#table-of-contents)

---

## 10. Loading UI and Suspense

**Definition:** `loading.jsx` is the file convention that automatically wraps a route segment in a React Suspense boundary, whose fallback UI shows while the segment's async content (data fetching included) streams in — Next.js's declarative skeleton state.

**Deep dive — what actually happens on slow routes**
- Without a boundary, a slow async page delays the whole response. With `loading.jsx`, Next splits the route into an instantly sendable **shell** plus the suspending content, and shows the fallback in place of the suspending part.
- Because async Server Components suspend during their `await`s, no extra state wiring is needed — you declare UI states instead of writing `isLoading` booleans ([React file, Section 18](React-Interview-Preparation.md)).
- Nesting works per segment: `/dashboard/settings/loading.jsx` covers only settings, so deep routes get nested skeletons at different granularities.
- For finer control than the file-level fallback, place `<Suspense>` around chosen components inside a page — mixed file-level and inline boundaries compose naturally.
- Skeleton design tip: keep the placeholder the same size as the final content so there is no layout shift when the swap happens.

**Diagram**

```
 browser receives HTML shell immediately
        |
 <Suspense fallback={<Loading/>}> ...async page content... </Suspense>
        |                                  |
 skeleton shows RIGHT NOW         server still fetching data and
                                   streaming RSC payload chunks
        |                                  |
        +--------- payload arrives -------+
                    |
        skeleton is swapped for real content (no page reload)
```

**Code**

```jsx
// app/dashboard/loading.jsx
export default function Loading() {
  return <p>Loading dashboard...</p>;
}
```

```jsx
// app/dashboard/page.jsx — the async work the fallback covers
async function getStats() {
  await new Promise((r) => setTimeout(r, 1500));       // pretend slow DB
  return { users: 1200 };
}

export default async function Page() {
  const stats = await getStats();
  return <p>Users: {stats.users}</p>;
}
```

**Reference:** [Next.js — Loading UI](https://nextjs.org/docs/app/api-reference/file-conventions/loading)

[↑ Back to Table of Contents](#table-of-contents)

---

## 11. Error UI and Not Found

**Definition:** `error.jsx` is the per-segment React error boundary — necessarily a Client Component receiving `error` and a `reset` callback — `global-error.jsx` catches failures in the root layout itself, and `not-found.jsx` renders the segment's not-found UI whenever `notFound()` is called or no route matches.

**Deep dive — the escalation ladder**
1. A page throws during render → the nearest `error.jsx` below the failing segment renders its fallback; `reset()` re-renders the segment for a retry.
2. A **layout itself** fails → segment-level boundaries (whose scope is below layouts) cannot catch it → escalate to `global-error.jsx`, which must render its own `<html>`/`<body>`.
3. A route calls `notFound()`, or the URL matches nothing → nearest `not-found.jsx`; if none exists in that branch, the root `not-found.jsx` answers.
- Why must `error.jsx` be a Client Component? Because error boundaries are React client machinery — retries, fallback trees and recovery all live client-side; server components cannot host them (same reason class-based boundaries survive — see [React file, Section 39](React-Interview-Preparation.md)).
- Boundaries are **UX**, not monitoring: log the real error server-side (or to Sentry) where it occurs; show users a calm fallback with a retry path.
- Error props arrive serializable (`error.digest` exists to correlate logs); do not render raw `error.message` for user-facing copy.

**Diagram**

```
 render of /dashboard/deep-page fails
        |
 nearest error.jsx above the failing segment
   -> fallback UI + [Try again] button (calls reset())
        |
 root layout itself crashed?
   -> global-error.jsx (must include <html>/<body>)
        |
 notFound() called, or no route matched?
   -> nearest not-found.jsx, else root not-found.jsx
```

**Code**

```jsx
// app/dashboard/error.jsx — "use client" is mandatory
"use client";

export default function DashboardError({ error, reset }) {
  return (
    <div>
      <h2>Something went wrong in dashboard.</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

```jsx
// app/not-found.jsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404 — page not found</h1>
      <Link href="/">Go home</Link>
    </div>
  );
}
```

**Reference:** [Next.js — error.js](https://nextjs.org/docs/app/api-reference/file-conventions/error), [Next.js — not-found.js](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)

[↑ Back to Table of Contents](#table-of-contents)

---

## 12. Navigation with Link and useRouter

**Definition:** Navigation in the App Router happens client-side without full reloads through the `<Link>` component (which prefetches route payloads when visible), while programmatic control lives in the `useRouter` hook from `next/navigation` (`push`, `replace`, `refresh`, `back`) plus the server-side `redirect()` function for navigating during rendering or inside Server Actions.

**Deep dive — prefetch, router cache and refresh**
- `<Link>` differs from `<a>` in two ways: it performs client-side route transitions (no document reload, shared layouts stay mounted) and it **prefetches** the target's RSC payload in the background when it enters the viewport (production), so clicks feel instant.
- Unlike React Router's `NavLink`, Next provides **no automatic active class** — derive it yourself with `usePathname()` and compare segments.
- `router.refresh()` re-requests the current route's server output — the companion you call after mutations when you chose not to `revalidateTag` the data, letting the user see updated server data without a full reload.
- `router.push()` keeps history; `router.replace()` swaps the entry (post-login you usually `replace`); `router.back()` mimics the browser's back button.
- Server-side, `redirect("/login")` inside an async page/layout/Server Action ends that unit of work with a navigation; it must run outside `try/catch` blocks that would swallow it.
- Query strings: read client-side via `useSearchParams()`; server-side via the page's `searchParams` prop (async — [Section 27](#27-dynamic-apis-cookies-headers-searchparams)).

**Code**

```jsx
// app/components/Nav.jsx — server component nav using Link
import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link> | <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}
```

```jsx
// app/components/LoginButton.jsx — programmatic navigation (client)
"use client";

import { useRouter } from "next/navigation";

export default function LoginButton() {
  const router = useRouter();

  return (
    <button onClick={() => router.push("/dashboard")}>
      Log in and enter dashboard
    </button>
  );
}
```

```jsx
// app/components/ActiveTab.jsx — active-link highlight (client)
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ActiveTab({ href, label }) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link href={href} style={{ fontWeight: active ? 700 : 400 }}>
      {label}
    </Link>
  );
}
```

```jsx
// server-side redirect inside an async page
import { redirect } from "next/navigation";

export default async function OldPage() {
  redirect("/dashboard/new");
}
```

**Reference:** [Next.js — Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating)

[↑ Back to Table of Contents](#table-of-contents)

---

## 13. Parallel and Intercepting Routes

**Definition:** Parallel routes render multiple pages in one layout simultaneously through named slot folders (`@analytics`) whose components the layout receives as separate props, while intercepting routes (`(.)folder`, `(..)folder`) display one route inside the current layout's context — the standard pattern for modal-in-place navigation.

**Deep dive — mental model for each**
- Parallel slots turn one URL into a **grid of independently navigable panels**: each slot remembers its own active child (its own URL state within the slot), which is exactly what complex dashboards want — click a row in the analytics panel and only that panel changes while the sibling panels persist.
- A slot with no matching content for the current navigation renders its `default.jsx` (or renders nothing) — that fallback is mandatory bookkeeping for slot state.
- Intercepting routes match a path **relative to the current segment**: `(.)photo` intercepts a sibling segment, `(..)photo` a level up, `(..)(..)photo` two levels up, `(...)` from the root. The classic recipe: `/feed` shows a photo link that opens as a modal without leaving the feed layout, while hitting `/photo/1` directly still renders the standalone page.
- These are advanced conventions — in interviews, explain them through use cases (split-view dashboards; modals with shareable URLs) rather than syntax trivia.

**Diagram**

```
 app/dashboard/
 ├── layout.jsx     renders: <Nav/>{dashboard}{analytics}
 ├── @dashboard/page.jsx   } two parallel slots rendered
 ├── @analytics/page.jsx    } side-by-side in ONE layout
 └── default.jsx           fallback when a slot has no match

 intercepted modal flow:
 user on /feed clicks a photo link (/photo/1)
   -> app/feed/(..)photo/... intercepts:
      "stay inside feed layout; render /photo/1 as a modal"
 user opens /photo/1 directly (fresh URL)
   -> app/photo/page.jsx renders the full standalone page
```

**Code**

```jsx
// app/dashboard/layout.jsx — parallel slots arrive as props
export default function DashboardLayout({ dashboard, analytics }) {
  return (
    <div className="grid">
      <section>{dashboard}</section>
      <section>{analytics}</section>
    </div>
  );
}
```

```jsx
// app/dashboard/@analytics/page.jsx — one slot's page
export default function AnalyticsPanel() {
  return <p>Analytics content (independently navigable slot)</p>;
}
```

**Reference:** [Next.js — Parallel Routes](https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes), [Next.js — Intercepting Routes](https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes)

[↑ Back to Table of Contents](#table-of-contents)

---

## 14. Route Segment Config

**Definition:** Route segment config is a set of exported constants placed directly in a page/layout/route file — `export const dynamic`, `revalidate`, `runtime`, `fetchCache`, `preferredRegion`, `maxDuration` — that explicitly forces rendering mode, caching behaviour and execution environment for that segment instead of relying on inferred defaults.

**Deep dive — the switches you will actually set**
- `export const dynamic = "force-static"` forces build-time output even if heuristics hesitated; `"force-dynamic"` forces per-request rendering; `"auto"` lets usage decide ([Section 21](#21-static-vs-dynamic-rendering)).
- `export const revalidate = 3600` sets the segment's time-based ISR window in seconds (overridable per-fetch by fetch options).
- `export const runtime = "nodejs" | "edge"` chooses the execution environment ([Section 41](#41-node-runtime-vs-edge-runtime)); `preferredRegion` and `maxDuration` refine deployment targets/timeout ceilings.
- `fetchCache` (`"force-cache"`, `"only-no-store"`, `"default"`) overrides fetch defaults for the segment.
- Version-aware caution: with **Cache Components** enabled (Next 16), `'use cache'` directives are the sanctioned way to opt into caching and segment-config caching options interact with that model — state version and flag before quoting behaviour ([Section 25](#25-cache-components-and-use-cache)).
- Discipline: prefer letting data usage decide, and reserve config for deliberate overrides — config sprinkled randomly is how teams end up with unexplained dynamic behaviour.

**Code**

```jsx
// app/products/page.jsx
export const revalidate = 3600;   // refresh this page hourly (ISR)
export const dynamic = "auto";   // infer from usage (default)

export default async function Products() {
  const products = await fetch("https://api.example.com/products").then((r) => r.json());
  return (
    <ul>
      {products.map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}
```

**Reference:** [Next.js — Route Segment Config](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 3: RENDERING AND DATA FETCHING

## 15. Server Components

**Definition:** A Server Component is a React component that executes only on the server: it can read databases and secrets directly, await async data inline, never ships its own code or dependencies into the browser bundle, and cannot host client interactivity (state, effects, event handlers) — and in the App Router every component is a Server Component by default until a file opts out with `"use client"`.

**Deep dive — what runs where, and the payload**
- Think of the app as split into two worlds. The **server world** executes your `page.jsx`/`layout.jsx` functions: they call the DB, await APIs, and return JSX descriptions. The **client world** receives a serialized form of that output (the **RSC payload**) plus references to any Client Components, hydrating only those.
- Because the component's *code* never travels, big dependency trees (`date-fns`, markdown parsers, DB drivers) cost the user zero kilobytes — you keep client JS for genuinely interactive islands only.
- Serialization is the boundary's language: props passed from server into client components must survive serialization — plain data survives; functions, class instances and component references do not ([Section 17](#17-composing-server-and-client-components)).
- Server Components can be `async` functions natively — the "loading state" of a server component is not a spinner you wire but a Suspense boundary you declare ([Section 10](#10-loading-ui-and-suspense), [Section 20](#20-streaming-ssr-and-suspense)).
- Allowed: `async`/`await`, DB/secret access, importing client components, rendering other server components. Not allowed: `useState`, `useEffect`, `onClick`, `window`/`localStorage`, context providers (client-side React state machinery lives across the boundary).

**Diagram**

```
        SERVER                                      BROWSER
 app/page.jsx (Server Component)
   reads DB / API / secrets directly
        |
 renders RSC payload (serialized UI tree)
   contains <ClientComp> references (code NOT included here —
   only a pointer that the browser will fetch and hydrate)
        |  stream (progressive)
        v
 browser paints shell, hydrates ONLY the client islands
   (server component code and its data fetching
    were never downloaded — tiny JS budget)
```

**Code**

```jsx
// app/users/page.jsx — Server Component (default in app/)
export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const users = await res.json();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>   // pure server-rendered markup
      ))}
    </ul>
  );
}
```

**Reference:** [Next.js — Server Components by default](https://nextjs.org/docs/app/getting-started/updates#server-components-by-default), [react.dev — RSC](https://react.dev/reference/rsc/server-components)

[↑ Back to Table of Contents](#table-of-contents)

---

## 16. Client Components and the use client Boundary

**Definition:** A Client Component is a component whose file starts with the `"use client"` directive — from that point onward the component and everything its module imports are compiled for the browser, can use React state/effects/events, and hydrate onto the server-rendered markup rather than executing on the server.

**Deep dive — boundary semantics worth knowing cold**
- `"use client"` declares a **boundary**, not just one file: every module that boundary file imports (directly or transitively) joins the client graph and lands in the browser bundle. That is why a stray deep import of a heavy chart library through one client leaf suddenly bloats the JS.
- Client components still render on the server for the initial HTML — Next renders their markup server-side and hydrates in the browser. So they are not "CSR-only"; they are "interactive-capable on both sides".
- Reach for the directive when you need: `useState`/`useReducer`, `useEffect`, event handlers, browser APIs, context providers, or class-based error boundaries.
- Do **not** reach for it merely to fetch data — async Server Components fetch closer to the data and keep secrets safe ([Section 18](#18-data-fetching-in-server-components)).
- Placement rule of thumb: pages/layouts stay server; push `"use client"` to the smallest interactive leaf (a button, a search box) and pass serializable props down.
- Directives are siblings: `"use client"` pushes work to the browser; `'use cache'` opts into caching ([Section 25](#25-cache-components-and-use-cache)); `"use server"` marks server-callable functions ([Section 28](#28-server-actions)).

**Diagram**

```
 page.jsx (server)
    |
    +-- ServerList (server)            stays server-side, ZERO js shipped
    |
    +-- InteractiveCard.jsx  "use client"  <-- BOUNDARY
          |
          +-- Button.jsx                 (no directive) joins client graph
          +-- Chart.jsx                  imported here -> also client JS
                                         (heavy library cost lands!)
```

**Code**

```jsx
// app/components/Counter.jsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

```jsx
// app/page.jsx — server page hosting the interactive island
import Counter from "./components/Counter";

export default function Home() {
  return (
    <main>
      <h1>Server-rendered heading</h1>
      <Counter />      {/* hydrated island */}
    </main>
  );
}
```

**Reference:** [Next.js — Client Components](https://nextjs.org/docs/app/getting-started/updates#client-components)

[↑ Back to Table of Contents](#table-of-contents)

---

## 17. Composing Server and Client Components

**Definition:** Composing server and client components means keeping the server/client boundary as low in the tree as possible and crossing it only with serializable props — server components render client components as islands, while client components receive server-rendered content back through their `children` slot instead of importing it directly.

**Deep dive — legal crossings versus illegal ones**
- **Server → Client (props):** fine, as long as the props are serializable — strings, numbers, booleans, arrays, plain objects, Dates. Functions and component references are not serializable, so you cannot pass a server-defined handler into a client component.
- **Server content flowing *through* a client component:** fine — render a server component as the `children` of a client wrapper (a client theme shell wrapping server-rendered articles). The children were produced on the server and are injected as content; nothing functions cross the wire.
- **Client importing a Server Component:** not allowed as a live import — the server module's functions cannot serialize. The workaround *is* the children pattern.
- **Client → server behaviour:** the sanctioned channel is passing a **Server Action** reference into a client component (Actions are the one function-shaped thing designed to cross the wire) — see [Section 28](#28-server-actions).
- Context providers, because they wrap subtrees, must sit in Client Components; server children then flow through them untouched ([Section 39](#39-state-management-in-nextjs) uses exactly this pattern).

**Diagram**

```
 ROOT LAYOUT (server)
   |-- <ServerNav>                      server
   |-- <ClientThemeShell>  "use client" (holds ThemeContext.Provider)
         |  children slot
         +-- <ServerArticle>            server content passing THROUGH
                                        a client component — legal!
 <ClientCard onClick={serverFn}>        illegal — functions cannot serialize
 <ClientCard action={serverAction}>     legal — Server Actions are the exception
```

**Code**

```jsx
// app/components/ThemeShell.jsx
"use client";

import { createContext, useContext, useState } from "react";

const ThemeCtx = createContext(null);

export function useTheme() {
  return useContext(ThemeCtx);
}

export default function ThemeShell({ children }) {
  const [theme, setTheme] = useState("light");

  const value = {
    theme,
    toggle: () => setTheme(theme === "light" ? "dark" : "light"),
  };

  return (
    <ThemeCtx.Provider value={value}>
      <div style={{ background: theme === "light" ? "#fff" : "#222", minHeight: "100vh" }}>
        <button onClick={value.toggle}>Toggle theme ({theme})</button>
        {children}      {/* server content flows through the client shell */}
      </div>
    </ThemeCtx.Provider>
  );
}
```

```jsx
// app/layout.jsx — server layout passing server children through the shell
import ThemeShell from "./components/ThemeShell";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeShell>{children}</ThemeShell>
      </body>
    </html>
  );
}
```

**Reference:** [Next.js — Composition Patterns](https://nextjs.org/docs/app/api-reference/directives/use-client#composition-patterns)

[↑ Back to Table of Contents](#table-of-contents)

---

## 18. Data Fetching in Server Components

**Definition:** Server-side data fetching in the App Router means writing `async` Server Components that `await fetch` (or direct DB calls) inline in the component itself — no `useEffect`, no client loading-state boilerplate — with caching chosen per request through fetch options or `'use cache'`, and with slow parts streamed behind Suspense boundaries.

**Deep dive — the waterfall problem and its fixes**
- Naive writing stacks sequential `await`s: fetch A (wait), then fetch B (wait), then fetch C — a waterfall where total time is the **sum** of the requests.
- Fix by parallelizing independent work with `Promise.all([a(), b()])` so the requests overlap — total time approaches the slowest single request.
- Sequential is still correct when a request genuinely needs a previous result (fetch the user, then fetch that user's orders) — waterfall is a bug only for *independent* fetches.
- Secret safety is a first-class win: DB credentials and private API keys remain server-side because this code never executes in the browser ([React file, Section 18](React-Interview-Preparation.md) contrasts the client-side pattern).
- Error handling: check `res.ok` and throw; the segment's `error.jsx` renders the fallback ([Section 11](#11-error-ui-and-not-found)).
- Caching semantics are version-dependent (Next 15+ keeps `fetch` uncached by default) — the details live in [PART 4](#part-4-caching).
- `fetch` with the same URL inside one render is **deduplicated** (request memoization) — free parallel-safe caching of identical calls ([Section 23](#23-the-four-caching-layers)).

**Diagram**

```
 request -> Next server
      |
 server component tree renders:
   page.jsx (async) ------- await fetch A --\
                                            +-- Promise.all (parallel!)
   PostList.jsx (async) ---- await fetch B -/
      |
 streamed as RSC payload -> browser paints shell + skeletons
      |
 data resolves -> streamed segments replace their skeletons
```

**Code**

```jsx
// app/products/page.jsx — parallel fetching, error-safe
async function getProducts() {
  const res = await fetch("https://api.example.com/products");
  if (!res.ok) throw new Error(`Products failed with status ${res.status}`);
  return res.json();
}

async function getCategories() {
  const res = await fetch("https://api.example.com/categories");
  if (!res.ok) throw new Error(`Categories failed with status ${res.status}`);
  return res.json();
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <>
      <ul>{categories.map((c) => <li key={c.id}>{c.name}</li>)}</ul>
      <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}
```

**Reference:** [Next.js — Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)

[↑ Back to Table of Contents](#table-of-contents)

---

## 19. Client Side Fetching

**Definition:** Client-side fetching is requesting data from inside Client Components — via `useEffect` plus state, or a cache library like TanStack Query/SWR — appropriate when the query depends on live user input (a search box, infinite scroll, widget interactions) rather than on the route itself.

**Deep dive — deciding server fetch versus client fetch**
- Fetch server-side when data is route-shaped: the page fundamentally needs it to render. Fetch client-side when the request depends on fast-changing client state (per-keystroke search), needs optimistic UI, or belongs to an island that loads after interaction.
- Same React rules apply inside Client Components: cleanup your races with `AbortController`, render loading/error states, and debounce inputs — patterns fully covered in [the React guide](React-Interview-Preparation.md).
- TanStack Query works unchanged inside Next Client Components (mark providers `"use client"`); SWR is the Vercel-native sibling with similar caching semantics.
- Never call secret-bearing APIs directly from the browser — proxy them through your own `route.js` handler so keys stay server-side ([Section 31](#31-route-handlers)).
- Beware hydration mismatches when data lands during render: fetch in effects/handlers, never during render ([Section 45](#45-hydration-errors-and-fixes)).

**Code**

```jsx
// app/components/UserSearch.jsx
"use client";

import { useEffect, useState } from "react";

export default function UserSearch() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch(`https://jsonplaceholder.typicode.com/users?name_like=${query}`, {
      signal: controller.signal,
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`Status ${r.status}`))))
      .then(setUsers)
      .catch((e) => { if (e.name !== "AbortError") setError(e.message); })
      .finally(() => setLoading(false));

    return () => controller.abort();     // race protection
  }, [query]);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users" />
      {loading && <p>Searching...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>
    </>
  );
}
```

**Reference:** [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)

[↑ Back to Table of Contents](#table-of-contents)

---

## 20. Streaming SSR and Suspense

**Definition:** Streaming SSR means the server starts sending HTML immediately and progressively transmits the rest as data resolves, using React Suspense boundaries as the seams where placeholders swap for real content — and because the App Router streams by default, `loading.jsx` and inline `<Suspense>` boundaries are all you need to get it.

**Deep dive — why streaming changes perceived speed**
- Traditional SSR blocks the response until the entire tree (including the slowest query) has rendered — users stare at a white screen while one slow panel computes.
- Streaming inverts that: send the shell now; each Suspense boundary sends its fallback first and its real content later as an inline RSC chunk; the browser swaps fallbacks out as chunks arrive. Users read the header and click links while heavy panels finish.
- Boundary placement is a design decision: coarse boundaries (page-level via `loading.jsx`) trade granularity for simplicity; fine boundaries around individual slow components let independent parts appear at their own speeds.
- Keep fallback sizes stable to avoid layout shift, and keep truly critical content outside boundaries so it is never delayed.
- Streaming pairs naturally with Partial Prerendering ([Section 44](#44-partial-prerendering)): a static shell plus streamed dynamic holes.

**Diagram**

```
 SERVER                                      BROWSER
 render shell ----------------------------> paint instantly
 render <Suspense><SlowPanel/></Suspense>
   fallback chunk first -------------------> skeleton shows
 query resolves on server
 streams real RSC chunk -------------------> skeleton swaps to real UI
 next boundary resolves -------------------> next swap
 (user could already read/click the shell meanwhile)
```

**Code**

```jsx
// app/dashboard/page.jsx — granular streaming boundaries
import { Suspense } from "react";
import RevenuePanel from "./RevenuePanel";
import SlowActivity from "./SlowActivity";

export default function Page() {
  return (
    <>
      <h1>Dashboard shell (instant)</h1>

      <Suspense fallback={<p>Loading revenue...</p>}>
        <RevenuePanel />          {/* async server component */}
      </Suspense>

      <Suspense fallback={<p>Loading activity...</p>}>
        <SlowActivity />
      </Suspense>
    </>
  );
}
```

```jsx
// app/dashboard/RevenuePanel.jsx — the async component the boundary wraps
async function getRevenue() {
  await new Promise((r) => setTimeout(r, 1200));   // pretend slow query
  return { total: 45000 };
}

export default async function RevenuePanel() {
  const { total } = await getRevenue();
  return <p>Revenue: Rs. {total}</p>;
}
```

**Reference:** [Next.js — Streaming and Suspense](https://nextjs.org/docs/app/getting-started/partial-prerendering)

[↑ Back to Table of Contents](#table-of-contents)

---

## 21. Static vs Dynamic Rendering

**Definition:** A route renders statically (at build time, output cached and reused for every visitor) when everything it needs is available at build time, and dynamically (per request, on the server) the moment anything in it depends on request-time information — dynamic APIs such as `cookies()`/`headers()`, uncached `fetch` calls, or `searchParams` reads.

**Deep dive — the exact triggers and their reasoning**
- Why cookies/headers force dynamic: their values differ per visitor, so a single cached HTML string would leak or mis-serve — per-request rendering is the only honest answer.
- Why uncached fetch forces dynamic (the Next 15+ default): data of unknown freshness cannot be frozen into build-time output; you opt into caching deliberately ([Section 24](#24-fetch-caching-options), [Section 25](#25-cache-components-and-use-cache)).
- `searchParams` reads are per-request input by definition — same conclusion.
- `generateStaticParams` keeps parameterized routes static per known value, with unknown values falling back to on-demand rendering ([Section 8](#8-dynamic-routes-and-async-params)).
- Segment config can force either mode explicitly (`dynamic = "force-static"` / `"force-dynamic"`), but prefer natural selection from data usage — explicit force flags are for edge cases and debugging, not architecture ([Section 14](#14-route-segment-config)).
- Static output is stored as the **full route cache** (or Cache Components output) and served from the edge; dynamic routes still render fast thanks to streaming.

**Diagram — decision flowchart**

```
 route renders
      |
 does anything inside use REQUEST-TIME information?
    (cookies()/headers()/searchParams/uncached fetch)
      | yes                                    | no
      v                                         v
 DYNAMIC (render per request)            STATIC (render at build)
      |                                         |
 streams with Suspense;               stored output served on demand
 personalized responses                 (marketing pages, blog posts via
 (dashboards, carts, accounts)          generateStaticParams)
      |                                         |
 optionally cache slices via            refresh later with ISR /
 'use cache'                            revalidateTag for freshness
```

**Reference:** [Next.js — Static and Dynamic Rendering](https://nextjs.org/docs/app/getting-started/partial-prerendering)

[↑ Back to Table of Contents](#table-of-contents)

---

## 22. Incremental Static Regeneration

**Definition:** Incremental Static Regeneration (ISR) serves the statically generated page instantly and regenerates its content in the background either on a time interval (`revalidate`) or on demand (`revalidateTag` / `revalidatePath` once the underlying data changes), giving static speed without permanently stale content.

**Deep dive — stale-while-revalidate in practice**
- Time-based ISR (`export const revalidate = 60` on the segment, or `fetch(..., { next: { revalidate: 60 } })`): the first visitor after expiry receives the old page immediately while the server rebuilds; the next visitor receives the fresh copy. Nobody waits.
- On-demand ISR is the modern preferred flow: tag cached data (`next: { tags: ["products"] }`), then invalidate precisely after mutations with `revalidateTag("products")` from a Server Action or Route Handler — freshness tied to real data events, not clock guesses ([Section 26](#26-revalidation-with-revalidatetag-and-revalidatepath)).
- `revalidatePath("/products")` invalidates by path (broader, page-scoped) — reach for tags when multiple pages share one dataset.
- Version nuance for interviews: the Next 14 era treated most routes as static-by-default with ISR knobs; Next 15 made `fetch` uncached by default; Next 16's Cache Components make caching fully opt-in with `'use cache'` — always state the version before describing defaults ([Section 25](#25-cache-components-and-use-cache)).

**Diagram**

```
 build: page generated and stored
 request #1 (t < 60s since build): served from cache instantly
 request #2 (t > 60s):
    serves STALE page immediately      (user never waits)
    background rebuild starts
    | rebuild done
 request #3: served FRESH static page

 on-demand variant:
 data change -> revalidateTag("products")
   -> cached output tagged products invalidated immediately
   -> next request rebuilds; everything after is fresh
```

**Code**

```jsx
// app/products/page.jsx — time-based ISR plus tagging for on-demand
export const revalidate = 60;   // refresh at most hourly

export default async function Products() {
  const products = await fetch("https://api.example.com/products", {
    next: { tags: ["products"] },          // tag for revalidateTag
  }).then((r) => r.json());

  return (
    <ul>
      {products.map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}
```

**Reference:** [Next.js — ISR](https://nextjs.org/docs/app/guides/incremental-static-regeneration)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 4: CACHING

## 23. The Four Caching Layers

**Definition:** Next.js does not have one cache — it composes four cooperating layers: request memoization (dedupe identical fetches within a single render), the fetch data cache (store responses across requests/builds when opted in), the full route cache (store fully rendered route output), and the router cache (browser-side snapshots of visited routes) — each with its own scope, lifetime and invalidation mechanism.

**Deep dive — each layer in one breath, then details**
1. **Request memoization:** during one server render, two `fetch("X")` calls with identical options trigger one network request; the response is reused. Scope: a single render pass. Cost saved: duplicate I/O inside a request (e.g., layout and page both needing `/session`).
2. **Data cache (fetch cache):** keyed by URL plus options; stores response bodies beyond a single render — across requests and even the build — **only when caching is opted in** (force-cache, revalidate, tags, or `'use cache'` under Cache Components). Next 15+ default for plain `fetch` is **uncached**.
3. **Full route cache:** the HTML/RSC output of statically rendered routes is persisted at build (or first ISR render) and served on subsequent requests; revalidation (`revalidateTag`/`revalidatePath`/`revalidate`) refreshes it. Under Next 16 Cache Components, this storage backs `'use cache'` segments.
4. **Router cache:** client-side, in-browser: Next keeps payloads of visited routes for a short lifetime (30s dynamic, 5min static by default in recent versions) and reuses them for instant back/forward navigation and prefetch-then-visit flows; `router.refresh()` clears the current entry's snapshot.

**Key points**
- Debugging stale-data complaints means identifying **which layer** is stale: router cache fixes = `router.refresh()` or navigation; data cache fixes = tags/`revalidatePath`; full route cache fixes = revalidation or rebuild; memoization never persists across requests at all.
- Interview framing: *"Name the layer, then name its invalidation tool"* is the senior-level answer structure.
- Version caveat: Next 14's implicit static-by-default confused all four layers; 15 unbundled defaults (fetch uncached, GET handlers dynamic); 16 made caching opt-in through `'use cache'` — always qualify answers with the version ([Section 25](#25-cache-components-and-use-cache)).

**Diagram**

```
 ONE REQUEST arrives
      |
 server render starts
      |  fetch("/session")
      |__ Layer 1: request memoization  (this render's private dedupe)
      |      hit? reuse in render : miss -> Layer 2
      |
      |__ Layer 2: data cache  (opt-in: tags/revalidate/'use cache')
             hit? reuse body across requests : miss -> network
      |
 route fully rendered
      |__ Layer 3: full route cache / cached segment output
             static or 'use cache' output stored & served later
      |
 HTML + payload streamed
      |__ Layer 4: router cache (IN THE BROWSER)
             stores visited-route payloads for near-instant
             back/forward and prefetch navigation
```

**Reference:** [Next.js — Caching overview](https://nextjs.org/docs/app/guides/caching-and-revalidating)

[↑ Back to Table of Contents](#table-of-contents)

---

## 24. Fetch Caching Options

**Definition:** Fetch caching options are the per-request knobs on `fetch` in the App Router — `{ cache: "force-cache" }`, `{ cache: "no-store" }`, and the `next` extension object (`{ next: { revalidate, tags } }`) — that decide, for that single request, whether its response enters the data cache, for how long, and under which tags it can be invalidated.

**Deep dive — every option, its meaning and its era**
- `fetch(url)` — **no options**: Next 15+ sends it uncached (fresh per request); Next 14 cached it by default. Say the version.
- `fetch(url, { cache: "no-store" })` — explicitly never cache; the route becomes dynamic because request-time freshness is required.
- `fetch(url, { cache: "force-cache" })` — cache the response in the data cache indefinitely until invalidated.
- `fetch(url, { next: { revalidate: 3600 } })` — cache with a one-hour freshness window (per-request ISR semantics).
- `fetch(url, { next: { tags: ["products"] } })` — cache and make it invalidatable on demand via `revalidateTag("products")` — the recommended combo for cacheable datasets that change due to real mutations.
- Options can combine (`revalidate` plus `tags`); conflicts between multiple fetches with the same URL but different options use their union for freshness decisions.
- Under Next 16 Cache Components, segment/function-level `'use cache'` with `cacheTag`/`cacheLife` becomes the idiomatic replacement for hand-tuned fetch flags ([Section 25](#25-cache-components-and-use-cache)).

**Diagram**

```
               fetch(url, options?)
                        |
      option-free? -------------------> Next 15+: NO cache (dynamic)
                        |
      cache:"no-store" ----------------> never cached (dynamic route)
                        |
      cache:"force-cache" ------------> cached indefinitely
                        |
      next:{revalidate:N} -------------> cached N seconds (time ISR)
                        |
      next:{tags:[...]} ---------------> cached until revalidateTag(tag)
```

**Code**

```jsx
// app/products/page.jsx — the three practical shapes together
export default async function ProductsPage() {
  // 1) fresh every request (default since Next 15)
  const stock = await fetch("https://api.example.com/stock").then((r) => r.json());

  // 2) cached one hour (time-based)
  const categories = await fetch("https://api.example.com/categories", {
    next: { revalidate: 3600 },
  }).then((r) => r.json());

  // 3) cached until a mutation invalidates the tag (on-demand)
  const products = await fetch("https://api.example.com/products", {
    next: { tags: ["products"] },
  }).then((r) => r.json());

  return (
    <>
      <p>Live stock count: {stock.count}</p>
      <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}
```

**Reference:** [Next.js — fetch options](https://nextjs.org/docs/app/api-reference/functions/fetch)

[↑ Back to Table of Contents](#table-of-contents)

---

## 25. Cache Components and use cache

**Definition:** Cache Components (Next.js 16's caching model, enabled with `cacheComponents: true` in `next.config.js`) makes caching fully opt-in and explicit: routes render dynamically per request by default, and anything you want cached — a page, a layout, a component, or even a single fetch function — must carry the `'use cache'` directive, optionally tuned with `cacheLife` and `cacheTag`.

**Deep dive — the philosophy flip and the directive rules**
- The Next 15-and-earlier model: cache by default, opt out (`no-store`, dynamic APIs, version-14 static inference). The 16 model: cache nothing by default, opt in with `'use cache'` — deliberate, greppable caching with no silent surprises (a `cookies()` call deep in a subtree can no longer invisibly flip a route's caching behaviour; freshness becomes a directive you can see).
- Directive placement: at the top of a file (whole page/layout/component is cached), or at the top of a single async function body (just that function's result is cached — the successor of Next 15's `unstable_cache` role).
- Within a `'use cache'` scope you may call `cacheLife({ stale, revalidate, expire })` semantics (durations profile) and attach `cacheTag("products")` for invalidation.
- Dynamic request APIs (`cookies()`, headers, searchParams) stay dynamic: inside cached scopes they fail or must be read outside the cached boundary — structure components so user-specific bits render dynamically around cached shells.
- Migration headline: `unstable_cache(fn, keys, opts)` becomes `'use cache'` + `cacheTag`; route-level implicit statics become explicit directives on the route files.

**Diagram**

```
 Next 15 mindset:                    Next 16 + cacheComponents mindset:
 cached by default                   dynamic by default
 opt OUT with no-store               opt IN with 'use cache'
                                     ---------- page.jsx ----------
 implicit statics                    'use cache'
                                     export default async function Page(){
 invisible dynamics                    const data = await getCachedData();
 (cookies() somewhere deep)             return <Shell/>         } -> cached output
                                     cookies()/user bits stay in a separate
                                     dynamic component around the cached shell
```

**Code**

```js
// next.config.js
const nextConfig = {
  cacheComponents: true,       // enables Cache Components + 'use cache'
};
export default nextConfig;
```

```jsx
// app/products/page.jsx — explicit opt-in caching (Next 16)
"use cache";                    // caches this page's output

export default async function Products() {
  const products = await fetch("https://api.example.com/products").then((r) => r.json());
  return (
    <ul>
      {products.map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}
```

```jsx
// app/lib/getProducts.js — caching a single async function
export async function getProducts() {
  "use cache";                  // this function's result is cached
  const res = await fetch("https://api.example.com/products");
  if (!res.ok) throw new Error(`Status ${res.status}`);
  const data = await res.json();
  cacheTag("products");         // invalidate via revalidateTag("products")
  return data;
}
```

**Reference:** [Next.js — use cache directive](https://nextjs.org/docs/app/api-reference/directives/use-cache), [Next.js 16 blog](https://nextjs.org/blog/next-16)

[↑ Back to Table of Contents](#table-of-contents)

---

## 26. Revalidation with revalidateTag and revalidatePath

**Definition:** Revalidation is the act of throwing away previously cached output for chosen data or routes: `revalidateTag(tag)` invalidates every cached entry associated with a cache tag, `revalidatePath(path)` invalidates the cached route outputs for a given path, and time-based `revalidate` refreshes entries when their freshness window elapses — with Next 16 exposing an `updateTag` companion for immediate cache updates in Cache Components mode.

**Deep dive — where each tool belongs**
- Tag-based (`revalidateTag("products")`): precise, dataset-oriented. Attach the tag when producing data (fetch `next.tags`, or `cacheTag` inside `'use cache'`), then call the invalidator from the mutating Server Action or Route Handler after the write succeeds. Multiple pages sharing the products dataset all refresh together — tags beat path-flags at scale.
- Path-based (`revalidatePath("/products")`): route-oriented and simpler — use it when one page's cache is stale and tags feel like overhead; remember dynamic routes need concrete paths (`/products/42`) or route-pattern form.
- Time-based (`revalidate` on segments or fetches): background staleness bound — great for content that merely needs periodic freshness, wrong for user-authored mutations where freshness should be event-driven.
- Order of operations in an Action: perform the mutation **first**, then revalidate — otherwise you invalidate, re-render old data into cache, and ship stale-again content.
- Related companions: `router.refresh()` clears the browser's router cache for the current route when the user must see server data immediately without invalidating anything else ([Section 12](#12-navigation-with-link-and-userouter)).

**Diagram**

```
 Server Action "publish product"
      |
 await saveToDatabase(product)        1) mutate FIRST
      |
 revalidateTag("products")             2) invalidate tagged caches
 (or revalidatePath("/products"))
      |
 next request for /products
      -> cache layer finds tag invalidated
      -> re-renders with fresh DB data
      -> cached again until next invalidation
```

**Code**

```jsx
// app/actions.js — "use server" file exporting mutation actions
"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function publishProduct(formData) {
  const name = formData.get("name");

  await fetch("https://api.example.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  revalidateTag("products");        // precise: everything tagged products
  revalidatePath("/products");      // belt-and-braces path refresh
}
```

**Reference:** [Next.js — revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag), [Next.js — revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath)

[↑ Back to Table of Contents](#table-of-contents)

---

## 27. Dynamic APIs cookies headers searchParams

**Definition:** Dynamic APIs are Next's request-scoped functions — `cookies()` and `headers()` from `next/headers`, and the `searchParams` prop of pages — whose values exist only per request; since Next.js 15 they are asynchronous (Promises) and must be awaited, and reading them marks the route dynamic.

**Deep dive — awaiting, writing and the dynamic trigger**
- Reading: `const store = await cookies(); const token = store.get("session")?.value;` — headers likewise `await headers().then(h => h.get("x-api-key"))`.
- Writing cookies (only inside Server Actions or Route Handlers — pages cannot write response headers): `store.set("theme", "dark", { httpOnly: true, secure: true, sameSite: "lax" })` — the cookie attributes mirror the security guidance in [the React guide's storage section](React-Interview-Preparation.md).
- `searchParams` arrives as an awaited prop on pages: `const { q } = await searchParams;` — every read is per-request input, so the route renders dynamically ([Section 21](#21-static-vs-dynamic-rendering)).
- Inside Server Components, prefer reading user/session from these APIs over passing auth state from the client — the browser cannot forge what the server reads from the request itself.
- Hydration-safe replacements for `window.location.search`/`document.cookie` client hacks — use the server APIs on the server and `useSearchParams()` on the client.

**Diagram**

```
 async page render
      |
 const cookieStore = await cookies()   <-- PROMISE since Next 15
      |
 reads session cookie? -> output differs per user
      |
 => route is DYNAMIC by definition (cannot reuse one cached HTML)
      |
 Server Action mutating cookies?
      -> only Actions / Route Handlers may call .set(...)
         pages/layouts are read-only request handlers
```

**Code**

```jsx
// app/account/page.jsx — auth-aware page
import { cookies } from "next/headers";

export default async function AccountPage({ searchParams }) {
  const cookieStore = await cookies();               // async API
  const session = cookieStore.get("session")?.value;

  const { tab } = await searchParams;                // ?tab=orders
  const activeTab = tab ?? "profile";

  if (!session) {
    return <p>Please log in to view your account.</p>;
  }

  return (
    <div>
      <h2>Account</h2>
      <p>Showing tab: {activeTab}</p>
    </div>
  );
}
```

```js
// app/api/theme/route.js — writing cookies (allowed in handlers)
import { cookies } from "next/headers";

export async function POST(request) {
  const store = await cookies();
  store.set("theme", "dark", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });
  return Response.json({ ok: true });
}
```

**Reference:** [Next.js — cookies()](https://nextjs.org/docs/app/api-reference/functions/cookies), [Next.js — headers()](https://nextjs.org/docs/app/api-reference/functions/headers)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 5: MUTATIONS AND SERVER WORK

## 28. Server Actions

**Definition:** A Server Action is an async function marked with the `"use server"` directive (inline inside a server component or exported from a `"use server"` file) that Next compiles into an RPC-style endpoint callable from forms and Client Components — letting the browser trigger server-side mutations without you writing or exposing a REST route.

**Deep dive — how the magic stays safe and useful**
- The directive tells the bundler: "this function's *body* executes server-side only; generate a callable reference for the client." When a form submits to an action, Next serializes the arguments and invokes the function on the server — your page never ships the function's code or its secrets.
- Security posture (an interview favourite): actions are public entry points — anyone with the app URL can attempt a call — so **every action must validate inputs and authorize the user itself** (zod-style validation plus a session check); never trust "the client wouldn't send this".
- Form wiring: `<form action={fn}>` lets React/Next manage submission, pending state and progressive enhancement (the form even works before hydration); inside Client Components you can also call actions imperatively (`onClick={() => fn(data)}`).
- Return values are serializable state you can render (error/success messages), pairing naturally with `useActionState` ([Section 29](#29-forms-with-useactionstate-and-useformstatus)).
- After mutating, revalidate what changed (`revalidateTag`/`revalidatePath`) and optionally `redirect()` — both covered in [Section 26](#26-revalidation-with-revalidatetag-and-revalidatepath) and [Section 12](#12-navigation-with-link-and-userouter).

**Diagram**

```
 <form action={createTodo}>               (server component renders form)
      | user submits
 React/Next intercepts submit (no page reload)
      | serialize FormData
 RPC to "use server" function on the Next server
      | run validations + authorize session
      | write DB / call internal APIs
      | revalidateTag("todos")
      v
 return { ok, message } (serializable)
      |
 page re-renders with fresh cached data; UI shows result
 (function body + DB credentials never shipped to browser)
```

**Code**

```js
// app/actions.js — a dedicated "use server" module
"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createTodo(formData) {
  const title = String(formData.get("title") ?? "").trim();

  if (!title) {
    return { ok: false, message: "Title cannot be empty" };   // validation
  }

  await fetch("https://api.example.com/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, done: false }),
  });

  revalidateTag("todos");        // refresh cached todo data
  redirect("/todos");            // optional post-mutation navigation
}
```

```jsx
// app/todos/page.jsx — server page using the action in a plain form
import { createTodo } from "../actions";

export default function TodosPage() {
  return (
    <form action={createTodo}>
      <input name="title" placeholder="New todo" required />
      <button type="submit">Add todo</button>
    </form>
  );
}
```

**Reference:** [Next.js — Server Actions](https://nextjs.org/docs/app/getting-started/updating-data)

[↑ Back to Table of Contents](#table-of-contents)

---

## 29. Forms with useActionState and useFormStatus

**Definition:** `useActionState` (React 19 hook, re-exported through Next) binds an async Server Action to form state — returning `[state, formAction, isPending]` so pending flags and result/error messages come from the framework — while `useFormStatus` (called inside a form's child components) reads the enclosing form's submission status for spinners and disabled buttons.

**Deep dive — wiring the states without boilerplate**
- Signature: `const [state, formAction, isPending] = useActionState(actionFn, initialState)`. The action receives `(prevState, formData)` and returns the next state — put validation errors and success messages into that state instead of `useState` pairs.
- `formAction` goes into `<form action={formAction}>`; React manages submission; `isPending` drives the button while the server call runs.
- `useFormStatus` shines when the submit button is a separate component: it reads `{ pending, data, method, action }` from the nearest form context — no prop drilling of `isPending`.
- Progressive enhancement: plain forms with actions still submit (and server-render errors) even before hydration completes.
- Optimistic feedback (like buttons showing instant change with rollback) uses `useOptimistic` — [Section 30](#30-optimistic-updates).

**Diagram**

```
 user presses Submit
      |
 <form action={formAction}>          (React/Next manage submission)
      |
 async action(prevState, formData)
      | validate -> fail? return { ok:false, message:"..." }
      | mutate server data
      | revalidateTag(...)
      v
 return { ok:true, message:"Saved" }
      |
 state updates -> isPending=false -> UI renders result inline
 child <SubmitButton/> read pending via useFormStatus meanwhile
```

**Code**

```js
// app/actions.js
"use server";

export async function saveProfile(prevState, formData) {
  const name = String(formData.get("name") ?? "").trim();

  await new Promise((r) => setTimeout(r, 800));       // simulate latency

  if (!name) return { ok: false, message: "Name cannot be empty" };
  return { ok: true, message: `Saved: ${name}` };
}
```

```jsx
// app/profile/SubmitButton.jsx — nested status reader (client)
"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving..." : "Save profile"}
    </button>
  );
}
```

```jsx
// app/profile/page.jsx — page hosting the action-state form
"use client";

import { useActionState } from "react";
import { saveProfile } from "../actions";
import SubmitButton from "./SubmitButton";

export default function ProfilePage() {
  const [state, formAction, isPending] = useActionState(saveProfile, {
    ok: null,
    message: "",
  });

  return (
    <form action={formAction}>
      <input name="name" placeholder="Your name" />
      <SubmitButton />
      {state.message && (
        <p style={{ color: state.ok === false ? "red" : "green" }}>
          {state.message}
        </p>
      )}
      {isPending && <p>Working...</p>}
    </form>
  );
}
```

**Reference:** [react.dev — useActionState](https://react.dev/reference/react/useActionState), [react.dev — useFormStatus](https://react.dev/reference/react-dom/hooks/useFormStatus)

[↑ Back to Table of Contents](#table-of-contents)

---

## 30. Optimistic Updates

**Definition:** Optimistic updates render the expected result before the server confirms it and roll back automatically on failure — implemented in React 19/Next with `useOptimistic` inside Client Components, typically wrapping an action that will mutate state after it resolves.

**Deep dive — why reach for it**
- Waiting beats confusion for slow networks: a like button that flips instantly feels correct, and if the server rejects it React restores the true state without any manual undo code.
- Pattern: hold the real list/counter in state (or fetch it server-side), mirror it into `useOptimistic`, mutate the optimistic copy immediately on interaction, call the Server Action, and let the committed result replace the optimistic value — rollback needs no code when the action fails or the revalidated data arrives.
- Combine with `useTransition`'s pending flag when you still want a subtle "saving" indicator alongside the instant UI.
- Keep optimistic scope small and per-action; optimistic-ify entire multi-step workflows and you lose the simple rollback story.

**Code**

```jsx
// app/todos/LikeButton.jsx — optimistic like with a Server Action
"use client";

import { useOptimistic, useTransition } from "react";
import { likePost } from "../actions";

export default function LikeButton({ postId, initialLikes }) {
  const [optimisticLikes, setOptimisticLikes] = useOptimistic(
    initialLikes,
    (current, delta) => current + delta
  );
  const [, startTransition] = useTransition();

  function handleClick() {
    setOptimisticLikes(1);                    // show +1 instantly
    startTransition(async () => {
      await likePost(postId);                 // server mutation
      // revalidated data flows back; failure rolls back automatically
    });
  }

  return <button onClick={handleClick}>Like ({optimisticLikes})</button>;
}
```

```js
// app/actions.js — the action called above
"use server";

import { revalidateTag } from "next/cache";

export async function likePost(postId) {
  await fetch(`https://api.example.com/posts/${postId}/like`, {
    method: "POST",
  });
  revalidateTag("posts");
}
```

**Reference:** [react.dev — useOptimistic](https://react.dev/reference/react/useOptimistic)

[↑ Back to Table of Contents](#table-of-contents)

---

## 31. Route Handlers

**Definition:** Route Handlers are the `route.js` files that make an `app/` path an HTTP endpoint instead of a page: exported named async functions (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) receive the Web-standard `Request` and return `Response` objects — Next's App Router replacement for Pages Router `pages/api` files.

**Deep dive — semantics you will be asked about**
- Placement rule: `app/api/users/route.js` serves `/api/users`; a folder may hold a `page.jsx` **or** a `route.js`, never both (one is UI, one is an endpoint).
- Handlers run on the server by default, can read cookies/headers dynamically, and can stream responses (`new Response(stream)`), returning JSON (`Response.json(data)`) or redirects.
- Caching-by-version: Next 14 cached `GET` handlers by default; **Next 15 made GET handlers dynamic by default** — opt into caching with `export const dynamic = "force-static"` or by `'use cache'` under Cache Components. State the version, then the rule ([Section 25](#25-cache-components-and-use-cache)).
- Auth/validation duty is yours here just as in Server Actions: check session cookies, validate bodies, return proper status codes (401/403/422) — reuse the status-code playbook from [the React guide](React-Interview-Preparation.md).
- Secret-bearing third-party APIs belong here (server-side keys), so Client Components call your `/api/*` proxy instead of the vendor directly.

**Diagram**

```
 client fetch("/api/users")
        |
 app/api/users/route.js exports GET
        |
 await request.json() (if body) -> validate -> authorize
        |
 read cookies()/headers() if needed (dynamic)
        |
 return Response.json([...])  with status
        |
 caching: dynamic by default (Next 15+);
          force-static or 'use cache' to cache output
```

**Code**

```js
// app/api/users/route.js
const users = [{ id: 1, name: "Roshan" }, { id: 2, name: "Priya" }];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name");

  const result = name
    ? users.filter((u) => u.name.toLowerCase().includes(name.toLowerCase()))
    : users;

  return Response.json(result);                       // 200
}

export async function POST(request) {
  const body = await request.json();
  const name = String(body?.name ?? "").trim();

  if (!name) {
    return Response.json({ error: "name is required" }, { status: 400 });
  }

  const created = { id: Date.now(), name };
  return Response.json(created, { status: 201 });     // 201 Created
}
```

```js
// app/api/users/[id]/route.js — dynamic segment endpoint
export async function GET(request, { params }) {
  const { id } = await params;                        // async since Next 15
  const user = users.find((u) => String(u.id) === id);

  if (!user) {
    return Response.json({ error: "user not found" }, { status: 404 });
  }
  return Response.json(user);
}
```

**Reference:** [Next.js — Route Handlers](https://nextjs.org/docs/app/api-reference/file-conventions/route)

[↑ Back to Table of Contents](#table-of-contents)

---

## 32. Middleware and proxy.js

**Definition:** Middleware (conventionally the `middleware.js` file, renamed to `proxy.js` in Next.js 16) is code that runs before every matched request reaches your routes: it inspects and rewrites the request (path, headers, cookies) and can redirect or rewrite early — the canonical home for route guarding, A/B routing, locale redirects and adding request headers.

**Deep dive — model, order and boundaries**
- Execution order: proxy/middleware runs first for matched paths, then static assets/cache, then route rendering — so guards placed there protect every downstream page without repeating auth checks per route.
- Config lives in the same file: `export const config = { matcher: ["/dashboard/:path*"] }` limits which paths run the middleware (performance-critical — a bare matcher runs everywhere).
- The handler receives `request` (NextRequest) and returns `NextResponse.next()` to continue, `NextResponse.redirect("/login")` to send away, or a rewritten `NextResponse.rewrite(...)` to serve different content silently.
- Runtime boundary: middleware/proxy executes on the Edge runtime by default — no Node-only APIs (no DB drivers); verify session tokens cryptographically (JWT signature check) rather than touching the database from here ([Section 41](#41-node-runtime-vs-edge-runtime)).
- Version note: file renamed `middleware.js` → `proxy.js` in Next 16 with essentially the same role; mention both names in interviews to date your knowledge precisely.
- Middleware complements, not replaces, per-page server checks — authorization inside pages/actions remains the last line of defence ([Section 40](#40-authentication-patterns)).

**Diagram**

```
 request /dashboard/settings
        |
 proxy.js / middleware.js        (runs FIRST, edge)
        |
 config.matcher includes path? -- no --> continue to route
        | yes
 session cookie valid? -- no --> redirect("/login")
        | yes
 add request headers (e.g., x-user-id)
        |
 NextResponse.next()
        |
 static assets / cached output checked
        |
 route renders (page/layout/actions do their own checks too)
```

**Code**

```js
// proxy.js  (Next 16 convention; "middleware.js" pre-16)
import { NextResponse } from "next/server";

export function proxy(request) {
  const session = request.cookies.get("session")?.value;

  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);           // guard: send away
  }

  const headers = new Headers(request.headers);
  headers.set("x-user-session", session);        // enrich request
  return NextResponse.next({ request: { headers } });
}

// run only for protected areas (keep matchers narrow!)
export const config = {
  matcher: ["/dashboard/:path*", "/account/:path*"],
};
```

**Reference:** [Next.js — Middleware](https://nextjs.org/docs/app/api-reference/file-conventions/middleware)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 6: ASSETS AND SEO

## 33. Metadata API

**Definition:** The Metadata API lets any `layout.jsx`/`page.jsx` export a `metadata` object (static) or an async `generateMetadata` function (dynamic) that Next converts into correct `<title>`, `<meta>`, Open Graph and other head tags for that route — the App Router's replacement for manually managing `<Head>`.

**Deep dive**
- Static form: `export const metadata = { title: "Products", description: "..." }`; nested routes inherit from parent layouts, with deeper routes overriding.
- Dynamic form: `export async function generateMetadata({ params })` awaits the same data the page uses (often sharing the fetch dedupe of request memoization) — build titles from the post being rendered.
- Web conventions supported: `metadataBase`, `openGraph`, `twitter`, `robots`, `icons`, `alternates` (hreflang), `viewport` (separate export in recent versions).
- React 19's document-metadata hoisting makes raw `<title>`/`<meta>` in components legal too — prefer the Metadata API for full-route tags, raw tags for deep conditional cases.

**Code**

```jsx
// app/products/page.jsx
export const metadata = {
  title: "Products",
  description: "Browse our full catalog",
};

export default function Products() {
  return <h1>Products</h1>;
}
```

```jsx
// app/blog/[slug]/page.jsx — dynamic metadata per post
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await fetch(`https://api.example.com/posts/${slug}`).then((r) => r.json());

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, type: "article" },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = await fetch(`https://api.example.com/posts/${slug}`).then((r) => r.json());
  return <article><h1>{post.title}</h1><p>{post.body}</p></article>;
}
```

**Reference:** [Next.js — Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

[↑ Back to Table of Contents](#table-of-contents)

---

## 34. next/image

**Definition:** `next/image` is Next's optimized `<img>` component that automatically serves correctly sized modern formats (WebP/AVIF as supported), generates `srcset` variants, lazy-loads below-the-fold images, prevents layout shift via intrinsic sizing, and can proxy/optimize remote hosts configured in `next.config.js`.

**Deep dive**
- Why not plain `<img>`: raw tags ship full-resolution files, often jpeg, with no responsive variants and manual `loading="lazy"` discipline — bandwidth and Core Web Vitals (LCP/CLS) suffer.
- Usage: local images may be `import`ed (dimensions inferred, zero-CLS automatically); remote images need whitelisting — `images: { remotePatterns: [{ protocol: "https", hostname: "api.example.com" }] }` — plus explicit `width`/`height` or `fill` with a sized parent.
- Priority hint: `priority` on the above-the-fold hero image preloads it — the LCP play.
- Interview nuance: `unoptimized` disables the optimizer (some hosts/setups); explain trade-offs (no variants served) if asked.

**Code**

```jsx
// app/page.jsx — local import (dimensions auto-detected)
import Image from "next/image";
import hero from "../public/hero.png";

export default function Home() {
  return (
    <main>
      <Image src={hero} alt="Home hero" priority />          {/* LCP hero */}
      <Image src="/icons/logo.svg" alt="Logo" width={64} height={64} />
    </main>
  );
}
```

```js
// next.config.js — remote host whitelist
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "api.example.com" }],
  },
};
export default nextConfig;
```

**Reference:** [Next.js — next/image](https://nextjs.org/docs/app/api-reference/components/image)

[↑ Back to Table of Contents](#table-of-contents)

---

## 35. next/font

**Definition:** `next/font` self-hosts and preloads Google/local fonts at build time — downloading the font files into your deploy and generating size-adjusted `@font-face` CSS — which removes render-blocking third-party font CSS requests, eliminates layout shift from font swapping, and keeps user requests off Google's servers.

**Deep dive**
- `import { Inter } from "next/font/google"` returns a class you attach to a className; ` subsets: ["latin"]` is required (preloading hints).
- Variable fonts are preferred (`variable: "--font-inter"` exposes a CSS variable for Tailwind/global use); weights and axes are configurable.
- Local fonts load via `next/font/local` with `src` files (woff2) — for licensed brand fonts.
- Payoff to quote: zero external font requests, no invisible-text flicker (FOUT), measurable CLS improvement.

**Code**

```jsx
// app/layout.jsx — font wiring at the root
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter)" }}>{children}</body>
    </html>
  );
}
```

**Reference:** [Next.js — next/font](https://nextjs.org/docs/app/getting-started/fonts)

[↑ Back to Table of Contents](#table-of-contents)

---

## 36. next/script and Third Party Scripts

**Definition:** `next/script` is Next's script-loading component with explicit strategy control (`beforeInteractive`, `afterInteractive` default, `lazyOnload`, `worker`) so third-party analytics/chat/widget scripts load when appropriate instead of blocking rendering like naive `<script src>` tags in the body.

**Deep dive**
- Strategies: `afterInteractive` (default; loads after the page becomes interactive), `lazyOnload` (idle-time — analytics), `beforeInteractive` (critical loaders, only in the root layout), `worker` (runs the script inside a web worker — opt-in, keeps the main thread free).
- Passing data per route: embed scripts only in the layouts/pages that need them; put global analytics in the root layout.
- Inline scripts with `id` are supported for small snippets; always give third-party snippets the narrowest possible scope.

**Code**

```jsx
// app/layout.jsx — analytics loaded lazily, not blocking
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://analytics.example.com/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
```

**Reference:** [Next.js — next/script](https://nextjs.org/docs/app/api-reference/components/script)

[↑ Back to Table of Contents](#table-of-contents)

---

## 37. Static Assets and the Public Folder

**Definition:** The `public/` folder holds static files served from the site root exactly as stored — `public/favicon.svg` is reachable at `/favicon.svg` — bypassing bundling and caching-control stays manual, while images that need optimization should instead live next to code and flow through `next/image` ([Section 34](#34-nextimage)).

**Key points**
- Put here: favicon, robots.txt / sitemap fallback files, downloadable PDFs, legacy vendor files — anything served byte-for-byte.
- Do not import from `public/` in JS; reference by absolute URL path.
- `app/favicon.ico` (and sibling icon conventions) get automatic metadata wiring for icons — preferred for the app icon specifically.

**Code**

```jsx
// app/layout.jsx — favicon from app conventions + public asset usage
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <img src="/brand/datasheet.pdf-placeholder.png" alt="Datasheet preview" />
        {children}
      </body>
    </html>
  );
}
```

**Reference:** [Next.js — public folder](https://nextjs.org/docs/app/api-reference/file-conventions/public)

[↑ Back to Table of Contents](#table-of-contents)

---

## 38. Sitemap Robots and Manifest

**Definition:** SEO support files are code-defined routes in the App Router — `app/sitemap.js` returns the URL set (XML sitemap) served at `/sitemap.xml`, `app/robots.js` returns crawler rules served at `/robots.txt`, and `app/manifest.js` returns the web-app manifest consumed by installable/PWA contexts.

**Deep dive**
- Sitemap may be async and generate-static-params-like — fetch real content URLs and return them with `lastModified`; dynamic-route pages get one entry per known param value.
- Robots rules pair `allow`/`disallow` with per-environment logic — do not ship your staging host allowed.
- These file conventions complement the Metadata API ([Section 33](#33-metadata-api)): metadata handles per-page head tags; these files handle site-level crawler/install contracts.

**Code**

```js
// app/sitemap.js
export default async function sitemap() {
  const posts = await fetch("https://api.example.com/posts").then((r) => r.json());

  return [
    { url: "https://example.com/", lastModified: new Date() },
    { url: "https://example.com/products", lastModified: new Date() },
    ...posts.map((p) => ({
      url: `https://example.com/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt),
    })),
  ];
}
```

```js
// app/robots.js
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/account/"] }],
    sitemap: "https://example.com/sitemap.xml",
  };
}
```

**Reference:** [Next.js — sitemap.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap), [Next.js — robots.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 7: STATE AND AUTH

## 39. State Management in Next.js

**Definition:** State management in a Next.js App Router app means classifying state by where it can live — URL/search params (shareable, server-readable), cookies/server session (request-scoped), server data caches (framework-managed freshness), and local client state (`useState`/Context/Zustand inside Client Components) — instead of defaulting everything to a client store.

**Deep dive — the placement ladder**
1. **URL state** (`?q=laptop&sort=price`): the most Next-native store — survives refresh, back/forward, sharing; servers read it via `await searchParams` and clients via `useSearchParams()`. Prefer it for filters/sorts/pagination.
2. **Server/session state** (cookies, DB rows behind tags): per-user data whose mutation path is Server Actions plus revalidation — this is most "app state" in a server-first app, and it hydrates-free (no client cache duplication).
3. **Server-data caches** (fetch cache / `'use cache'` with tags): shared datasets with explicit freshness — treat them as cache entries, not state ([PART 4](#part-4-caching)).
4. **Client state** (`useState`, Context, Zustand/Redux Toolkit inside `"use client"` leaves): only for genuinely ephemeral UI state — dropdown open, form draft, optimistic counters — kept small and low in the tree.
- The framework change versus SPA React: state that once had to be global (current data) now often lives server-side, so libraries shrink to UI-leaf duty — context providers must sit in Client Components with server children flowing through ([Section 17](#17-composing-server-and-client-components)).

**Diagram**

```
 where should this state live?
   |__ shareable via link / refresh-surviving?  -> URL (searchParams)
   |__ per-user, request-scoped, sensitive?      -> cookies/session server-side
   |__ shared dataset needing freshness control?-> fetch cache + tags / 'use cache'
   |__ purely interactive UI moment?              -> useState/Context/Zustand
                                                  inside client components
```

**Code**

```jsx
// app/products/page.jsx — URL as the state store (filters)
export default async function ProductsPage({ searchParams }) {
  const { sort } = await searchParams;
  const order = sort === "price" ? "price" : "name";

  const products = await fetch(`https://api.example.com/products?sort=${order}`).then(
    (r) => r.json()
  );

  return (
    <>
      <a href="/products?sort=price">Sort by price</a>
      <a href="/products?sort=name">Sort by name</a>
      <ul>{products.map((p) => <li key={p.id}>{p.name} — Rs. {p.price}</li>)}</ul>
    </>
  );
}
```

**Reference:** [Next.js — Managing UI state](https://nextjs.org/docs/app/getting-started/updating-data)

[↑ Back to Table of Contents](#table-of-contents)

---

## 40. Authentication Patterns

**Definition:** Authentication in Next.js is layered: an HttpOnly session cookie stores identity, `proxy.js` middleware rejects unauthenticated navigation early for protected paths, async pages/actions re-verify the session server-side (cookies-based), and Client Components render from server-provided user props instead of trusting client claims.

**Deep dive — the layers and their jobs**
1. **Session issuance:** login Route Handler or Server Action validates credentials and sets an HttpOnly, Secure, SameSite cookie — JavaScript cannot read it, blunting XSS theft ([React guide storage rules](React-Interview-Preparation.md)).
2. **Middleware/proxy pre-check:** cheap cookie-presence/JWT-signature check with `matcher` on `/dashboard/:path*` — redirect anonymous traffic to `/login` before any rendering work ([Section 32](#32-middleware-and-proxyjs)).
3. **Server-side re-verification:** pages and actions read `await cookies()` and confirm the session (and roles) before rendering or mutating — middleware optimizes UX; server checks enforce security; never rely on the client.
4. **Client rendering:** pass only display-safe user data (`name`, avatar URL) down as props; secrets and permissions stay server-side.
- Edge caveat: middleware runs on the edge runtime — validate tokens cryptographically there, and do database-backed session lookups in Node-runtime pages/actions ([Section 41](#41-node-runtime-vs-edge-runtime)).
- Provider note: libraries like Auth.js/NextAuth implement this shape for you; interviews reward describing the layering more than any library's config.

**Diagram**

```
 login POST -> Server Action/Route Handler
     | validate credentials
     | set HttpOnly Secure session cookie
 user hits /dashboard
     -> proxy.js: cookie present + signature valid?
            no -> redirect /login
            yes -> next()
     -> page renders: await cookies() -> verify session -> fetch own data
     -> client islands receive { user: { name } } props only
 logout action: cookie delete + redirect
```

**Code**

```js
// app/actions/auth.js — login/logout actions
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const res = await fetch("https://api.example.com/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) return { ok: false, message: `Login failed (${res.status})` };

  const { token } = await res.json();
  const store = await cookies();
  store.set("session", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/dashboard");
}

export async function logout() {
  const store = await cookies();
  store.delete("session");
  redirect("/login");
}
```

```jsx
// app/dashboard/page.jsx — server-side re-verification
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const store = await cookies();
  const token = store.get("session")?.value;

  if (!token) redirect("/login");            // enforce, not just optimize

  return <h2>Welcome to your dashboard</h2>;
}
```

**Reference:** [Next.js — Authentication guide](https://nextjs.org/docs/app/guides/authentication)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 8: RUNTIMES AND DEPLOYMENT

## 41. Node Runtime vs Edge Runtime

**Definition:** The Node runtime executes route code in a full Node.js environment (all npm packages, filesystem, DB drivers, long-lived connections), while the Edge runtime executes a Web-standard subset (fetch, streams, WebCrypto) on lightweight edge workers close to users — chosen per-route via `export const runtime = "nodejs" | "edge"` and constrained to near-instant cold starts with no Node APIs.

**Deep dive — choosing per route**
- Edge strengths: minimal cold start, geographic proximity (run in the PoP nearest the user), cheap redirects/rewrites/token checks — hence middleware/proxy defaulting there.
- Edge constraints: no Node built-ins (`fs`, most DB drivers), limited package compatibility, execution-time ceilings — heavy app logic stays in Node.
- Node strengths: full ecosystem, ORM/database connections, long computations (bounded by `maxDuration`), SSR pages/actions by default.
- Selecting per segment: `export const runtime = "edge"` inside a page/route/action opts just that unit; Route Handlers may also pin `preferredRegion`.
- Practical split to say aloud: *"Guard at the edge, compute in Node."*

**Code**

```js
// app/api/health/route.js — an edge-native endpoint
export const runtime = "edge";          // Web-standard APIs only

export async function GET() {
  return Response.json({ ok: true, ts: Date.now() });
}
```

**Reference:** [Next.js — Edge and Node runtimes](https://nextjs.org/docs/app/api-reference/edge)

[↑ Back to Table of Contents](#table-of-contents)

---

## 42. Environment Variables and Deployment Models

**Definition:** Environment variables load from `.env` files with the `NEXT_PUBLIC_` prefix exposing a variable to the browser bundle while everything else stays server-only, and deployment models range from Vercel's zero-config platform (push-to-deploy with preview environments) to self-hosting the `next build` output behind a Node server or a Docker container with `output: "standalone"`.

**Deep dive**
- Secrets discipline: DB URLs, vendor API keys and session secrets belong unprefixed (server-only); only genuinely public values (a maps-embed key with domain restrictions) take `NEXT_PUBLIC_` — once prefixed, the value is embedded client-side forever.
- Environment tiers: `.env.local` (ignored by git) for local secrets; platform env vars for staging/production — never commit real secrets to the repo.
- Self-host notes: `output: "standalone"` trims the build to a minimal server folder ideal for containers; you own scaling, cache stores and region placement; ISR and streaming work unchanged.
- Vercel flow: connect the Git repo — each PR gets a preview deployment, merges promote to production; caching layers run on the CDN.
- Interview framing: explain *why* a secret must not be `NEXT_PUBLIC_` even once — it ships inside public JS chunks.

**Diagram**

```
 .env.local
   DATABASE_URL=...            -> server code only (pages/actions/route.js)
   STRIPE_SECRET=...           -> server only
   NEXT_PUBLIC_MAP_KEY=...     -> ALSO embedded into browser bundle!
                                    (keep only public/lockdown-safe values here)

 deploy paths:
 A) git push -> Vercel -> preview per PR -> prod on merge
 B) next build (standalone) -> Docker image -> your cluster/servers
    (you run the Node server: `next start` / node server.js)
```

**Code**

```js
// app/lib/getDbUrl.js — server-only secret usage
export function getDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL missing — check deployment env");
  return url;
}
```

```js
// next.config.js — trimming output for self-host containers
const nextConfig = { output: "standalone" };
export default nextConfig;
```

**Reference:** [Next.js — Environment Variables](https://nextjs.org/docs/app/guides/environment-variables), [Next.js — Deploying](https://nextjs.org/docs/app/getting-started/deploying)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 9: PERFORMANCE AND ADVANCED

## 43. Performance Checklist

**Definition:** A Next.js performance pass means auditing four budgets — server response/streaming behaviour, client JavaScript weight, asset loading (images/fonts/scripts) and cache effectiveness — using measurements (build output analysis, React Profiler, Lighthouse) before touching code, and applying the matching fix per finding.

**Deep dive — the ordered playbook**
1. **Measure first**: build output route report (page sizes), React DevTools Profiler for client work, Lighthouse for field signals.
2. **Rendering placement**: keep pages server components; push `"use client"` to leaves; every file pulled into a client graph is browser weight ([Section 16](#16-client-components-and-the-use-client-boundary)).
3. **Streaming**: wrap slow panels in Suspense boundaries so shells paint immediately ([Section 20](#20-streaming-ssr-and-suspense)).
4. **Assets**: `next/image` with `priority` on the hero; `next/font` self-hosting; `next/script` lazy strategies ([Sections 34–36](#part-6-assets-and-seo)).
5. **Caching**: static/`'use cache'` everything cacheable; tag datasets and invalidate on mutation ([PART 4](#part-4-caching)).
6. **Client data**: debounced searches, AbortController races, TanStack Query caches for interactive queries ([Section 19](#19-client-side-fetching)).
7. **Router cache**: prefetch-friendly `<Link>` placement makes transitions instant ([Section 12](#12-navigation-with-link-and-userouter)).
8. **Concurrent React**: `useTransition`/`useDeferredValue` for heavy client renders; React Compiler reduces memoization boilerplate ([React guide Section 42](React-Interview-Preparation.md)).
9. **Long lists**: virtualization with `@tanstack/react-virtual` inside client islands.

**Reference:** [Next.js — Optimizing](https://nextjs.org/docs/app/guides/performance)

[↑ Back to Table of Contents](#table-of-contents)

---

## 44. Partial Prerendering

**Definition:** Partial Prerendering (PPR, Next 16's opt-in `experimental_ppr` flag building on Cache Components) produces one prerendered static shell per route containing the static parts, while dynamic, personalized holes — the cookie-dependent panels — stream into that shell at request time, combining static-speed shell delivery with request-fresh content.

**Deep dive — model and boundaries**
- The route's static frame (nav, layout chrome, cacheable content) is generated once and served from the edge; dynamic parts wrapped in Suspense arrive during the request — so the user receives meaningful pixels at static speed yet personalized data still renders per request.
- Suspense boundaries mark exactly where static ends and dynamic begins — PPR formalizes the seams streaming already uses ([Section 20](#20-streaming-ssr-and-suspense)).
- Interaction with caching: static regions align with `'use cache'` scopes; dynamic holes keep cookies/headers usage inside Suspense so they cannot accidentally degrade the shell ([Section 25](#25-cache-components-and-use-cache)).
- Interview phrasing: *"Static shell plus streamed dynamic holes — static speed, personalized content, one URL."*

**Diagram**

```
 BUILD: prerender static shell of /products
   (nav, footer, cached hero; holes left where dynamic parts sit)
 REQUEST:
   CDN serves shell instantly ---------------------> user paints immediately
   server renders dynamic holes (user-aware panels)
     streams into the Suspense holes ---------------> panels fill in live
```

**Code**

```js
// next.config.js — enabling PPR (Next 16 experimental flag)
const nextConfig = {
  cacheComponents: true,
  experimental_ppr: true,
};
export default nextConfig;
```

```jsx
// app/products/page.jsx — static shell + dynamic personalized panel
import { Suspense } from "react";
import RecommendedForUser from "./RecommendedForUser";

export default function ProductsPage() {
  return (
    <>
      <h1>Products catalog</h1>           {/* static shell content */}
      <Suspense fallback={<p>Loading recommendations...</p>}>
        <RecommendedForUser />           {/* dynamic hole (reads cookies) */}
      </Suspense>
    </>
  );
}
```

```jsx
// app/products/RecommendedForUser.jsx
import { cookies } from "next/headers";

export default async function RecommendedForUser() {
  const store = await cookies();         // dynamic API -> stays a hole
  const session = store.get("session")?.value ?? null;
  return <p>{session ? "Personalized picks" : "Popular picks"}</p>;
}
```

**Reference:** [Next.js — Partial Prerendering](https://nextjs.org/docs/app/getting-started/partial-prerendering)

[↑ Back to Table of Contents](#table-of-contents)

---

## 45. Hydration Errors and Fixes

**Definition:** Hydration errors occur when the HTML the server produced and the HTML the client's first render computes differ — React warns, discards the mismatching server markup, and re-renders client-side — and in Next.js they commonly come from browser-only values (`window`, `Date.now`, `Math.random`, locale formats) used during render instead of inside effects/handlers or behind stable guards.

**Deep dive — causes and repairs**
- Typical causes: reading `localStorage`/`window` during initial render; time/locale randomness (`Date`, `toLocaleString`) rendered on both sides; invalid HTML nesting (a `<div>` inside `<p>`) that browsers reparse differently; CSS-in-JS double-insertion styles during hydration.
- Repairs: move browser-dependent computation into `useEffect` (post-hydration) or render from server-safe data; use deterministic formatting (`useId` for identity, fixed locales/timezone for strings); gate truly client-only widgets behind a mounted-state flag; fix invalid nesting at the JSX level.
- Diagnosis tip: the React error overlay prints the mismatching text — diff it against the component that produced it; Next's error messages (improved in React 19 era) point at the specific attribute/text divergence.
- SSR/hydration conceptual link: [the React guide's Section 43](React-Interview-Preparation.md) covers SSR-vs-RSC depth — read them together.

**Code**

```jsx
// app/components/ThemeBadge.jsx — the fix pattern
"use client";

import { useEffect, useState } from "react";

export default function ThemeBadge() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setMounted(true);                                  // hydration done
    setTheme(localStorage.getItem("theme") ?? "light"); // browser-only read
  }, []);

  if (!mounted) return <span>Theme: ...</span>;        // server-stable markup
  return <span>Theme: {theme}</span>;
}
```

**Reference:** [react.dev — Hydration errors](https://react.dev/errors/hydration)

[↑ Back to Table of Contents](#table-of-contents)

---

## 46. Testing Next.js Apps

**Definition:** Testing a Next.js app layers three kinds of checks — unit tests for pure functions/libs (Vitest/Jest), component tests with React Testing Library against user-visible behaviour (roles, text, interactions), and route-level integration using the App Router test harness (rendering a page module with mocked `fetch`/cookies) — the same "test what users experience" philosophy as pure React, with server-component render added to the picture.

**Deep dive**
- Component tests: RTL patterns from [the React guide](React-Interview-Preparation.md) apply unchanged inside Client Components; assertions target `getByRole`/`getByText` behaviour.
- Server components/pages: render the async component directly (`await Page({ params })`) in a test with stubbed fetch returning fixture JSON — validating markup and data-shape handling without booting the server.
- Route-handlers/actions: invoke the exported functions with crafted `Request`/FormData and assert statuses plus revalidation calls (mock `next/cache` where needed) — validating validation and authorization logic specifically ([Sections 28](#28-server-actions), [31](#31-route-handlers)).
- E2E (Playwright) covers routing, forms and auth flows end-to-end as the final belt.

**Code**

```jsx
// app/__tests__/page.test.jsx — direct async page render
import { render, screen } from "@testing-library/react";
import ProductsPage from "../products/page";

test("products page renders fetched names", async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([{ id: 1, name: "Tea" }]) })
  );

  const ui = await ProductsPage();              // run the server component
  render(ui);

  expect(await screen.findByText("Tea")).toBeInTheDocument();
});
```

**Reference:** [Testing Library docs](https://testing-library.com/docs/react-testing-library/intro/)

[↑ Back to Table of Contents](#table-of-contents)

---

## 47. Config Options and Migrating from Pages Router

**Definition:** `next.config.js` is the root configuration file (bundler choices, image domains, env exposure, output mode, cache-components and experimental flags), while migrating from Pages Router to App Router means relocating `pages/**` routes into `app/**` page/layout files, replacing data-fetching lifecycle methods (`getServerSideProps`/`getStaticProps`) with async Server Components and caching directives, and swapping `pages/api` handlers and `next/router` usage for `route.js` handlers and `next/navigation`.

**Deep dive — the translation table worth memorizing**

| Pages Router (legacy) | App Router (modern) |
|---|---|
| `pages/index.jsx` | `app/page.jsx` |
| `pages/_app.jsx`, `_document.jsx` | `app/layout.jsx` (persistent layouts) |
| `getServerSideProps` | async Server Component fetching (dynamic route) |
| `getStaticProps` + `getStaticPaths` | static route + `generateStaticParams` (+ ISR/caching directives) |
| `pages/api/x.js` default handlers | `app/api/x/route.js` exported verb functions |
| `next/router` (`useRouter().push`) | `next/navigation` (`useRouter().push`, `usePathname`, `useSearchParams`) |
| `<Head>` management | Metadata API / `generateMetadata` |
| `next/dynamic` app-level code splitting | route-level automatic splitting + `next/dynamic` still available |

- Migration advice: move route-by-route, keep both routers mounted during transition (they interoperate), start with leaf static pages, and leave data-heavy dashboards last once caching decisions are explicit.
- Config highlights to know by name: `output: "standalone"` (containers), `images.remotePatterns`, `cacheComponents`, `experimental_ppr`, `experimental.actions` era flags.

**Code**

```js
// next.config.js — a realistic modern config
const nextConfig = {
  cacheComponents: true,          // opt-in caching model (Next 16)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "api.example.com" }],
  },
  // output: "standalone",        // uncomment for Docker deploys
};

export default nextConfig;
```

**Reference:** [Next.js — Upgrading / migrating](https://nextjs.org/docs/app/guides/upgrading)

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 10: MUST-KNOW TERMS GLOSSARY

| Term | One-line definition |
|---|---|
| Next.js | Full-stack React framework adding routing, rendering strategies, backend endpoints and tooling |
| App Router | Modern router driven by the `app/` directory and special file names |
| Pages Router | Legacy router driven by the `pages/` directory |
| `page.jsx` | Route UI file — its presence makes a folder routable |
| `layout.jsx` | Segment wrapper UI that persists across navigation inside the segment |
| `template.jsx` | Segment wrapper that remounts on every navigation |
| `loading.jsx` | Automatic Suspense fallback for a segment |
| `error.jsx` / `global-error.jsx` | Client error boundaries for segment/root-layout failures |
| `not-found.jsx` | UI for unmatched routes and `notFound()` calls |
| `route.js` | HTTP endpoint file (exported verb functions replace `pages/api`) |
| Route group | `(group)` folder — organizes layouts without joining the URL |
| Private folder | `_folder` — excluded from routing, for co-location |
| Dynamic segment | `[id]` folder serving many URLs with awaited `params` |
| Catch-all / optional catch-all | `[...slug]` / `[[...slug]]` multi-segment matching |
| Server Component | Component executing only server-side; no client JS shipped; async allowed |
| Client Component | `"use client"`-marked component compiled for the browser; state/effects/events allowed |
| RSC payload | Serialized server-render tree streamed to the browser and hydrating client islands |
| Server Action | `"use server"` async function callable from forms/clients; executes server-side |
| Route Handler | Exported verb functions (`GET`, `POST`...) in `route.js` returning `Response` |
| Middleware / `proxy.js` | Pre-route code (Next 16: `proxy.js`) that guards/rewrites/redirects matched requests |
| SSG / static rendering | HTML generated at build time and reused |
| SSR / dynamic rendering | HTML generated per request on the server |
| ISR | Static output refreshed on a timer or on demand in the background |
| Streaming | Progressive delivery of shell then Suspense-resolved content |
| Suspense boundary | Seam where a fallback swaps for real streamed content |
| Request memoization | Dedupe of identical fetches within one render |
| Data cache | Opt-in storage of fetch responses across requests/build |
| Full route cache | Stored output of statically rendered routes |
| Router cache | Browser-side snapshots of visited routes for instant navigation |
| Cache Components | Next 16 opt-in caching model keyed on the `'use cache'` directive |
| `'use cache'` | Directive marking a page/component/function's output as cached |
| `cacheTag` / `cacheLife` | Tuning invalidation identity and durations inside cached scopes |
| `revalidateTag` | Invalidate cached entries carrying a tag |
| `revalidatePath` | Invalidate cached route output for a path |
| `generateStaticParams` | Lists known dynamic-segment values to prerender |
| `generateMetadata` | Async per-route head-tag generation |
| `next/image` | Optimized image component (variants, lazy-load, no CLS) |
| `next/font` | Self-hosted, preload-safe fonts |
| `next/script` | Strategy-controlled third-party script loading |
| Partial Prerendering | Static shell plus streamed dynamic holes per route |
| Hydration error | Server HTML vs first client render mismatch |
| Node runtime | Full Node.js execution environment for routes |
| Edge runtime | Web-standard subset executed near users (middleware home) |
| `NEXT_PUBLIC_` | Prefix exposing an env variable into the browser bundle |
| `output: "standalone"` | Trimmed build output for container self-hosting |
| Turbopack | Next's default bundler since Next 16 |

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 11: BEST PRACTICES

**Structure and routing**
1. One route concern per folder; keep private helpers in `_lib`/`_components` underscore folders inside `app/`.
2. Reserve layouts for shared chrome; never duplicate navbars in each page.
3. Use route groups to give sections their shells without URL pollution.
4. Add `loading.jsx` to any segment whose page awaits data — declare UX instead of writing spinners.

**Rendering architecture**
5. Keep pages/layouts server by default; push `"use client"` to the smallest interactive leaf ([Section 16](#16-client-components-and-the-use-client-boundary)).
6. Cross the server/client boundary only with serializable props; use `children` to pass server content through client wrappers ([Section 17](#17-composing-server-and-client-components)).
7. Fetch server-side wherever the page needs the data; go client only for live-input queries ([Section 18](#18-data-fetching-in-server-components), [Section 19](#19-client-side-fetching)).
8. Parallelize independent fetches with `Promise.all`; keep waterfalls only where data truly chains.

**Caching discipline**
9. State the version, then the caching rule; under Next 16 treat caching as opt-in `'use cache'` scopes ([Section 25](#25-cache-components-and-use-cache)).
10. Tag cacheable datasets (`cacheTag`/fetch `tags`) and invalidate precisely after mutations — mutate first, then `revalidateTag` ([Section 26](#26-revalidation-with-revalidatetag-and-revalidatepath)).
11. Keep cookie/header usage confined to genuinely dynamic components so static shells stay prerenderable; PPR-friendly code separates shell from holes ([Section 44](#44-partial-prerendering)).

**Mutations and forms**
12. Validate inputs and authorize sessions inside every Server Action and Route Handler — actions are public entry points ([Section 28](#28-server-actions)).
13. Prefer `useActionState`/`useFormStatus` wiring for forms over manual pending/error state ([Section 29](#29-forms-with-useactionstate-and-useformstatus)).
14. Return serializable state from actions; use `redirect()` after successful mutations when navigation is the right outcome.

**Assets and SEO**
15. `next/image` for raster imagery (with `priority` only on the hero); `next/font` for all fonts; `next/script` with lazy strategies for analytics ([PART 6](#part-6-assets-and-seo)).
16. Use the Metadata API per route; generate sitemap/robots in code so content-driven URLs stay complete.

**Security and correctness**
17. Secrets stay unprefixed server env vars; anything `NEXT_PUBLIC_` ships to browsers forever ([Section 42](#42-environment-variables-and-deployment-models)).
18. Sessions in HttpOnly Secure SameSite cookies; verify auth in middleware for UX and in pages/actions for enforcement ([Section 40](#40-authentication-patterns)).
19. Check `res.ok` and surface status-aware messages (401 re-auth, 429 retry, 5xx retry screen) — the status-code playbook from the React guide applies to Route Handlers unchanged.

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 12: COMMON MISTAKES

| # | Mistake | Correct approach |
|---|---|---|
| 1 | Marking whole pages `"use client"` | Keep pages server; client-ify only interactive leaves |
| 2 | Importing heavy libraries inside client graphs | Import them in server components or split further down |
| 3 | Passing functions/instances from server to client props | Serializable props only; use Server Actions for behaviour |
| 4 | Importing a server component inside a client file | Pass it as `children` through a client wrapper |
| 5 | `useEffect` fetching data the page needs to render | Async Server Component fetching instead |
| 6 | Forgetting `await params` / `await cookies()` | These are Promises since Next 15 |
| 7 | Sequential awaits for independent fetches | `Promise.all` parallelization |
| 8 | `key={index}` on reorderable lists rendered from server data | Stable data ids |
| 9 | Assuming `fetch` caching defaults by 14-era memory | State version: 15/16 default uncached; opt in explicitly |
| 10 | Expecting cached pages after GET Route Handlers without opting in | `force-static` / `'use cache'` where intended |
| 11 | Revalidating before the mutation completes | Mutate first, then `revalidateTag`/`revalidatePath` |
| 12 | Blanket `revalidatePath("/")` instead of tags | Tag datasets; invalidate precisely |
| 13 | Calling `cookies().set()` inside pages | Writes allowed only in Actions/Route Handlers |
| 14 | Treating Server Actions as private | They are public endpoints: validate + authorize every call |
| 15 | Rendering `error.message` raw in `error.jsx` | Show calm fallbacks; log details server-side |
| 16 | Plain `<a>` for internal navigation | `<Link>` for prefetching client-side transitions |
| 17 | Forgetting `notFound()` for missing dynamic data | Render `not-found.jsx` instead of empty pages |
| 18 | `window`/`Date.now`/`Math.random` during render | Effects/handlers or mounted-flag pattern ([Section 45](#45-hydration-errors-and-fixes)) |
| 19 | Bundling secrets as `NEXT_PUBLIC_` | Server-only env for secrets, always |
| 20 | Node-only imports inside middleware/proxy | Edge-safe code there; DB work in pages/actions |
| 21 | Skipping `loading.jsx`/Suspense on slow routes | Declare fallbacks to enable streaming |
| 22 | Missing `default.jsx` for parallel slots | Provide slot fallbacks when using parallel routes |

[↑ Back to Table of Contents](#table-of-contents)

---

# PART 13: INTERVIEW QUESTIONS WITH ANSWERS

Refined from the research sources listed in [Sources](#sources). Read the answer, then say it in your own words with one concrete example.

### Section A — Fundamentals (freshers)

**Q1. What is Next.js and why use it over plain React?**
A full-stack React framework providing routing, server-first rendering, backend endpoints and asset optimization — solving React SPA pain points: slow first paint, weak SEO defaults, and no server-side home for secrets.

**Q2. Is Next.js frontend or backend?**
Both: React UI plus Route Handlers and Server Actions — one repo holds UI and server endpoints/mutations.

**Q3. What are Server Components and Client Components?**
Server Components run only server-side (async data, secrets, zero client JS); Client Components carry `"use client"` and hydrate for state/effects/events. App Router components are server by default.

**Q4. Where does `"use client"` actually apply?**
To the file and everything it imports — it defines a boundary joining the browser graph; placement low in the tree keeps bundles small.

**Q5. What does `layout.jsx` do and how does it differ from `page.jsx` and `template.jsx`?**
Layout wraps a segment and persists across navigation; page is the route's leaf UI; template remounts on each navigation into the segment.

**Q6. Explain static vs dynamic rendering.**
Static renders at build for all visitors; dynamic renders per request whenever cookies/headers/searchParams/uncached fetch are involved — state the trigger examples.

**Q7. What is SSG vs SSR vs ISR vs CSR in Next.js terms?**
Build-time HTML; per-request HTML; static HTML refreshed in background (timer or tag); browser-side rendering inside client components respectively.

**Q8. What is the root layout responsible for?**
Mandatory `<html>`/`<body>` wrapper, global CSS/providers entry, and the outermost metadata scope.

**Q9. How does navigation work — `<Link>` vs `<a>`?**
Link performs client-side transitions with prefetching and keeps layouts mounted; anchors trigger full document reloads.

**Q10. What are route groups and private folders?**
`(group)` organizes layouts without URL segments; `_folder` removes routing for co-located internal files.

**Q11. What are dynamic routes, and how do you read params today?**
Bracket folders (`[id]`) serving many URLs; params arrive as a Promise — `const { id } = await params` (Next 15+).

**Q12. What is `generateStaticParams` for?**
Listing known dynamic-segment values at build time so those pages prerender statically.

**Q13. What do `loading.jsx` and `error.jsx` provide?**
Automatic Suspense fallbacks and client error boundaries per segment — `reset()` retries rendering; `global-error.jsx` covers root-layout failures.

**Q14. What is the Metadata API?**
`metadata` export or async `generateMetadata` producing per-route title/meta/OpenGraph tags, replacing manual `<Head>` management.

### Section B — Rendering and data (0–3 years)

**Q15. Why can Server Components use `async` directly?**
They execute on the server during rendering — awaits pause that server render (streaming behind Suspense), which the browser never runs.

**Q16. Can Client Components fetch data too?**
Yes — via effects or TanStack Query/SWR — best reserved for live-input queries; route-shaped data belongs to async server fetching.

**Q17. What rules apply to props crossing the server/client boundary?**
Serializable values only — functions/class instances/components cannot cross; behaviour crosses as Server Action references.

**Q18. How do you avoid fetch waterfalls in server components?**
Parallelize independent calls with `Promise.all`; keep sequencing only for genuinely dependent data.

**Q19. What is streaming SSR and how do you opt in?**
Progressive shell-then-content delivery; boundaries come from `loading.jsx` and inline `<Suspense>` wrapping slow async parts.

**Q20. Why must `error.jsx` be a Client Component?**
Error boundaries are React client machinery — retry/fallback flows run client-side; server components cannot host them.

**Q21. How do you render a 404 for missing dynamic data?**
Call `notFound()` in the page; the nearest `not-found.jsx` renders.

**Q22. What is hydration and what causes hydration errors here?**
Attaching client interactivity to server HTML; mismatches arise from browser-only/time-random values during render — fix with effects, stable formatting and mounted guards.

**Q23. How do you read the current path and query in a client component?**
`usePathname()` and `useSearchParams()` from `next/navigation`; server-side pages read awaited `searchParams`.

**Q24. How does the router cache affect "stale" back-navigation?**
Visited-route payloads snapshot briefly in the browser; `router.refresh()` refetches current route server output.

### Section C — Caching (the version-aware section)

**Q25. Name Next.js's caching layers.**
Request memoization, fetch/data cache, full route cache, router cache — then name each layer's invalidation tool.

**Q26. What are fetch's caching options and their defaults now?**
`cache: "no-store"` (never), `"force-cache"`, `next.revalidate`, `next.tags`; plain fetch defaults uncached since Next 15.

**Q27. What changed in caching from Next 14 → 15 → 16?**
14: implicit statics/cached fetch by default; 15: fetch uncached, GET handlers dynamic, async request APIs; 16: opt-in Cache Components with `'use cache'`, `cacheTag`/`cacheLife`, proxy rename — quote the version before rules.

**Q28. What does `'use cache'` do and where can it sit?**
Marks a page/component/async-function's output as cached; placement at file top or function top; tunable with `cacheLife` and invalidatable via tags.

**Q29. How does `revalidateTag` differ from `revalidatePath`?**
Tag invalidates every cached entry sharing a dataset tag; path invalidates route output for a URL; time-based `revalidate` refreshes on windows.

**Q30. How does ISR work mechanically?**
Stale page serves instantly while background regeneration runs; next request receives fresh static output; on-demand variant uses tags after mutations.

**Q31. How does request memoization differ from the data cache?**
Memoization dedupes identical fetches within one render pass; the data cache persists opted-in responses across requests/builds.

**Q32. A user reports stale dashboard data — walk your debugging.**
Identify the layer: router cache (refresh/back-nav), data cache tags (invalidate after mutation), full route cache (revalidate/rebuild), or plain uncached fetch (verify fetch options); fix the matching knob.

### Section D — Mutations, handlers, middleware (3+ years)

**Q33. What is a Server Action and why is it safe-ish?**
A `"use server"` async function compiled into an RPC endpoint; the body stays server-side — but actions are public entry points, so validate inputs and authorize sessions inside each.

**Q34. How do forms work with actions and `useActionState`?**
`<form action={fn}>` lets React manage submission/pending; `useActionState` returns `[state, formAction, isPending]` with the action as `(prevState, formData)` returning serializable state.

**Q35. What does `useFormStatus` add?**
Nested child components read the enclosing form's submission status — spinner/disabled logic without prop drilling.

**Q36. How do optimistic updates work here?**
`useOptimistic` renders the expected result instantly and rolls back on failure — the like-button pattern with a Server Action completing the truth.

**Q37. What are Route Handlers and how do they differ from Server Actions?**
`route.js` exported verb functions serving HTTP endpoints (for external/typed API consumers); actions are form/RPC mutations — handlers when you need a URL contract, actions for app-internal writes.

**Q38. How are GET Route Handlers cached today?**
Dynamic by default since Next 15; opt in via `force-static` or `'use cache'` — state the version.

**Q39. What is middleware/proxy.js for, and what runs there?**
Pre-route interception for guarding, rewrites and redirects with matcher-scoped paths; executes on the Edge runtime — signature checks, not DB calls.

**Q40. How do cookies work across the request cycle?**
Read via awaited `cookies()` in pages/actions; written only in Actions/Route Handlers with HttpOnly/Secure/SameSite attributes.

### Section E — Architecture, state, auth, deployment (senior)

**Q41. How do you decide where state lives in an App Router app?**
Ladder: URL params → server session/cookies → tagged server-data caches → client stores (Context/Zustand) only for ephemeral UI leaves.

**Q42. Why is server state preferable to duplicating it client-side?**
Freshness and authorization centralize server-side; client caches shrink to interactive queries — fewer states to sync, secrets stay put.

**Q43. Describe a production auth flow in Next.js.**
Login action sets HttpOnly session cookie; `proxy.js` matcher redirects anonymous navigations early; pages/actions re-verify session server-side; clients receive display-only user props.

**Q44. Why can't middleware do DB session lookups?**
Edge runtime lacks Node APIs — validate token signatures cryptographically there; keep database-backed checks in Node-runtime pages/actions.

**Q45. Node vs Edge runtime — how do you choose per route?**
Edge for guard-level latency near users (Web-standard APIs); Node for ecosystem/DB/long compute — pin with `export const runtime`.

**Q46. What does `NEXT_PUBLIC_` actually do?**
Inlines the variable into the browser bundle at build time — hence only safe for public values; secrets must stay server-only.

**Q47. How do you deploy Next.js without Vercel?**
`next build` with `output: "standalone"` into containers running the Node server; you own scaling, cache stores and regions.

**Q48. How do preview deployments help teams?**
Per-PR isolated deployments catch regressions in real routing/caching behaviour before merge — Vercel's core workflow.

### Section F — Performance and advanced (senior)

**Q49. Your page ships too much JS — diagnose.**
Inspect build route report; find `"use client"` boundaries pulling heavy graphs; push boundaries lower; move data fetching server-side; split large client islands.

**Q50. Why `next/image` and `next/font` over raw tags?**
Responsive modern-format variants, lazy-loading and zero-CLS sizing; self-hosted preloaded fonts without third-party CSS blocking — LCP/CLS wins.

**Q51. What is Partial Prerendering and when does it shine?**
Static prerendered shell plus streamed dynamic Suspense holes — personalization without giving up static-speed shell delivery.

**Q52. How do Suspense boundaries relate to PPR holes?**
They mark the static/dynamic seams — holes are exactly where your Suspense-wrapped dynamic parts sit.

**Q53. How do you test Server Components and actions?**
Render awaited page components with stubbed fetch under RTL; invoke action/handler functions with crafted FormData/Requests asserting statuses and validation — plus E2E for flows.

**Q54. How do you migrate a Pages Router app?**
Route-by-route: map `pages/*` to `page/layout` files, translate `getServerSideProps`/`getStaticProps` to async components and caching directives, replace `pages/api` with `route.js`, swap routers; both routers interoperate during transition.

**Q55. What Turbopack change matters operationally?**
Default bundler since 16 — faster dev/build cycles; webpack remains legacy fallback; build pipeline answers should acknowledge it.

### Section G — Scenario favourites

**Q56. Build a product page: catalog static, per-user recommendations dynamic.**
Static catalog from tagged cached fetches; Suspense-wrapped `RecommendedForUser` reading cookies dynamically; PPR/Cache Components keep the shell prerendered — code shown in [Section 44](#44-partial-prerendering).

**Q57. An admin list shows newly added rows inconsistently.**
Check mutation path: does the action call `revalidateTag("products")` after the write? Are fetches actually cached/tagged under the running version? Then check router-cache staleness for the admin visiting the page.

**Q58. A form works locally, 500s in production.**
Inspect the action: env vars missing server-side, third-party API blocked, or redirect inside try/catch swallowing — verify validation returns, log digest server-side.

**Q59. Hydration warning appears on a theme toggle.**
Server renders "light", client reads storage pre-paint — use the mounted-flag/effect pattern ([Section 45](#45-hydration-errors-and-fixes)).

**Q60. Dashboard feels fast for you, slow abroad.**
Rendering placement likely Node-region-bound: enable static/cached shells where possible, PPR holes for personalization, edge middleware guards, and verify asset CDN usage.

---

# PART 14: LAST-MINUTE REVISION CARD

```
 FOUNDATION
   Next.js = React framework: routing, rendering strategies,
   backend endpoints, asset optimization, deploy model.
   App Router (app/) is modern; Pages Router is legacy.

 RENDERING
   Server Components by default (async, secrets, zero client JS).
   "use client" = boundary: file + its imports join browser bundle.
   Cross boundaries with serializable props; children pattern for
   server content through client wrappers.

 ROUTING FILES
   page / layout (persists) / template (remounts) /
   loading (Suspense) / error (client boundary) / not-found /
   route.js (API endpoint) / (group) hides from URL / _private off.

 DATA + CACHING (say the version first!)
   Next 15+: plain fetch uncached; GET handlers dynamic;
   params/cookies/searchParams are Promises -> await them.
   Next 16: cacheComponents -> caching is opt-in via 'use cache'
   with cacheTag/cacheLife. Layers: memoization, data cache,
   full route cache, router cache. Invalidate: revalidateTag
   (dataset), revalidatePath (route), revalidate (time).
   Mutate FIRST, then invalidate.

 MUTATIONS
   Server Actions ("use server") = public RPC endpoints:
   validate + authorize every call. useActionState gives
   [state, formAction, isPending]; useFormStatus in children.
   useOptimistic = instant UI + auto rollback.

 ASSETS / SEO
   next/image (priority only on hero), next/font (self-host),
   next/script (lazyOnload analytics), Metadata API + generateMetadata,
   sitemap.js / robots.js / manifest.js.

 STATE / AUTH / RUNTIME
   State ladder: URL params -> server session -> tagged caches ->
   client stores for UI leaves. Auth: HttpOnly cookie +
   proxy.js guard (edge, signature checks) + server re-verify
   (Node, DB checks). Secrets never NEXT_PUBLIC_.

 PERFORMANCE
   Measure -> server-first pages -> Suspense streaming ->
   image/font/script optimization -> targeted caching ->
   PPR static shell + dynamic holes.
```

[↑ Back to Table of Contents](#table-of-contents)

---

## Sources

Research performed December 2026 with web searches across Next.js version changes, App Router internals, caching model evolution, and interview content; conceptual guidance cross-checked against official nextjs.org documentation and react.dev.

**Version research (15 → 16 changes, Cache Components, proxy, Turbopack):**
- [Next.js 15 to 16 Migration Playbook — Digital Applied](https://www.digitalapplied.com/blog/next-js-15-to-16-migration-playbook-cache-components-2026)
- [Next.js Route Handlers: GET stopped caching in 15, caching in 16 — dev.to](https://dev.to/parsajiravand/nextjs-route-handlers-get-stopped-caching-in-15-how-to-cache-in-16-56nb)
- [Complete App Router Guide (15/16) — Codercops](https://blog.codercops.com/blog/nextjs-15-16-app-router-guide)
- [Next.js 16 Cache Components migration guide — shubhra.dev](https://shubhra.dev/tutorials/nextjs-16-cache-components)
- [Why your Next.js cache isn't working (four layers) — dev.to](https://dev.to/pockit_tools/why-your-nextjs-cache-isnt-working-and-how-to-fix-it-in-2026-10pp)
- [Next.js 16 caching demystified — Hashnode (Mudassir Works)](https://mudassirworks.hashnode.dev/next-js-16-caching-demystified-what-changed-what-broke-and-how-to-fix-it)
- [Next.js 16 App Router best practices — weber-media](https://www.weber-media.com/en/insights/nextjs-complete-guide)

**Interview question research:**
- [Next.js Interview Questions 2026 — CloudSoft Solutions](https://cloudsoftsol.com/blog/nextjs-interview-questions-2026/)
- [50 Next.js Interview Questions + graded practice — gitgood.dev](https://gitgood.dev/blog/top-50-nextjs-interview-questions-2026)
- [Next.js Interview Questions — ITFlashcards](https://www.itflashcards.com/blog/nextjs-interview-questions/)
- [Next.js senior interview questions (App Router, RSC, caching, deployment) — Prachub](https://prachub.com/resources/next-js-interview-questions-for-senior-engineers-app-router-rsc-caching-and-deployment)
- [Next.js Interview Questions & Answers — Hyring toolkit](https://hyring.com/jobseeker-toolkit/interview-questions/technical/nextjs)
- [Next.js interview questions with real examples — EmergiMentors](https://emergimentors.com.au/blog/nextjs-interview-questions-guide)
- [Next.js questions for freshers — GreatFrontend](https://greatfrontend.com/blog/next-js-interview-questions-for-freshers)
- [25 Next.js questions for mid-level developers — dev.to (Bilal Shah)](https://dev.to/bilalshahdev/25-next-js-interview-questions-every-mid-level-developer-should-be-ready-to-answer-56h3)
- [MERN interview questions repo — GitHub (jaydippatel83)](https://github.com/jaydippatel83/mern-interview-questions/blob/main/NextJS/nextjs-interview.md)

**Official documentation used for concept accuracy:**
- [Next.js docs — App Router](https://nextjs.org/docs/app/getting-started)
- [Next.js — File Conventions reference](https://nextjs.org/docs/app/api-reference/file-conventions)
- [Next.js — Caching and revalidating](https://nextjs.org/docs/app/guides/caching-and-revalidating)
- [Next.js — Server Actions / updating data](https://nextjs.org/docs/app/getting-started/updating-data)
- [Next.js — Authentication guide](https://nextjs.org/docs/app/guides/authentication)
- [Next.js blog — Next.js 16](https://nextjs.org/blog/next-16)
- [react.dev — Server Components](https://react.dev/reference/rsc/server-components)

---

This file completes the workspace learning set alongside `React-Interview-Preparation.md` and `React-Concepts-and-Interview-Guide.md`: React for the component mental model, this file for where React runs and how the web serves it. In every interview answer, give the definition, name the version where behaviour changed, and attach one small example — that combination is what sounds senior. All the best.
