# Strapi + Next.js Page Builder Monorepo

A scalable, production-ready Page Builder architecture powered by **Strapi (CMS)** and **Next.js (Frontend)**.

This project enables dynamic page creation using a modular block-based system with full editor support, global blocks, and reusable content patterns.

---

# 📦 Project Architecture

This repository follows a **pnpm monorepo structure**:

```
root/
 ├── apps/
 │   ├── adit-web-admin   (Strapi CMS)
 │   └── adit-replica     (Next.js frontend)
 ├── packages/
 │   └── shared schemas / utilities
 ├── pnpm-workspace.yaml
 └── package.json
```

## 1️⃣ Strapi (CMS)

* Manages content collections
* Stores page-builder JSON structure
* Handles media uploads
* Provides API access to frontend
* Manages global blocks

## 2️⃣ Next.js Frontend

* Renders pages dynamically
* Uses `@wecre8websites/strapi-page-builder-react`
* Supports editor mode (`/editor` route)
* Handles UTM capture, forms, integrations

---

# 🧠 Core Concepts

## Page Builder Blocks

Each section of a page is a **block component**.

Every block follows this structure:

* `component.client.tsx` → UI logic
* `config.ts` → PageBuilder configuration

### Block Rules

* Blocks must be fully responsive
* No frontend-only editor controls
* CMS manages arrays (not JSON text fields)
* Never mutate props directly
* Support `isGlobal` when applicable

---

# 🔧 Environment Variables

Frontend requires:

```
NEXT_PUBLIC_LOCAL_API_BASE_URL=
NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES=
NEXT_PUBLIC_LOCAL_AUTH_TOKEN=
```

⚠️ Important:
`NEXT_PUBLIC_LOCAL_API_BASE_URL` already includes `/api/`

Correct usage:

```ts
${STRAPI_BASE}react-pages
```

NOT:

```ts
${STRAPI_BASE}/api/react-pages
```

---

# 🏗 How Pages Work

1. Strapi stores page structure in `react-pages`
2. Page contains an array of blocks
3. Frontend fetches page by slug
4. PageBuilder renders blocks dynamically

### Fetch Flow

```
Next.js (Server)
  ↓
Strapi API
  ↓
Return structured JSON
  ↓
Render PageBuilder blocks
```

---

# 🔁 URL Redirection & Routing

The system supports page-level URL redirection managed via CMS configuration.

Each page can define:

* `redirectTo` → Target URL
* `redirectType` → 301 (permanent) or 302 (temporary)

Redirection is handled at the routing level in Next.js, ensuring:

* SEO-safe permanent redirects
* Clean slug migrations
* Marketing campaign landing page swaps
* Legacy URL support

Redirect logic is evaluated before rendering page-builder content.

---

# 🔎 SEO & Metadata Management

Each page can include an SEO configuration block.

SEO capabilities include:

* Meta title
* Meta description
* Open Graph tags
* Canonical URL
* No-index / No-follow control
* Structured data (extensible)

SEO data is defined per page in Strapi and injected into the `<head>` dynamically during server rendering.

This ensures:

* Proper indexing
* Social sharing optimization
* Page-level control without developer changes

---

# 🧩 Form System & Design Patterns

Forms are fully configurable blocks within the Page Builder.

Capabilities include:

* Custom field schemas
* Layout variations (inline, split, full-width, card-based)
* Theming via Tailwind utility controls
* Success state layouts
* Integration hooks (email, webhooks, CRM, Google Chat)

Forms support reusable design patterns, allowing consistent branding across pages while enabling page-specific customization.

All form submissions integrate with the lead-generation workflow defined in Strapi.

---

# ✨ Global Blocks

Blocks can be marked as:

```
isGlobal: boolean
globalKey: string
```

When global:

* Content reused across multiple pages
* Editor highlights with glow effect
* Updates reflect everywhere

---

# 🧪 Development Setup

## Install Dependencies

```
pnpm install
```

## Run Strapi

```
pnpm dev
pnpm --filter adit-web-admin dev
```

## Run Frontend

```
pnpm --filter adit-replica dev
```

---

# 🧱 Creating a New Block

## Step 1: Create Component

`component.client.tsx`

* Accept typed props
* Fully responsive
* No editor-only UI
* No JSON parsing hacks

## Step 2: Create Config

`config.ts`

* Define fields properly (`array`, text, `select`, etc.)
* Use clean defaultProps
* Do NOT use `text` for arrays

## Step 3: Register in PageBuilderConfig

Add block to config registry.

---

# 🚀 Deployment Notes

* Production must use HTTPS
* Ensure Strapi CORS allows frontend domain
* Set production API token
* Use environment variables securely

---

# 🧩 Lead Generation Flow

The system supports:

* UTM parameter capture
* Cron jobs
* Webhooks
* Email sending
* Google Chat notifications

All coordinated around Strapi form submissions.

---

# 🛑 Common Mistakes to Avoid

❌ Using JSON string fields for arrays
❌ Mutating props inside components
❌ Duplicating `/api/` in endpoints
❌ Deeply nesting image objects
❌ Mixing editor UI into frontend components

---

# 📈 Future Improvements

* Drag & drop reordering

* Block versioning

* Visual theme system

* Block performance optimization

---

# 🏁 Summary

This Page Builder system is:

* Modular
* Scalable
* CMS-driven
* Editor-friendly
* Production ready

It provides a flexible architecture to build marketing pages, landing pages, and dynamic content-driven websites using Strapi and Next.js.

---

**Maintained by:** Internal Engineering Team
**Stack:** Strapi + Next.js + pnpm Monorepo
