# 02ai Website Rebuild — Design Doc

**Date:** 2026-03-01
**Owner:** Dandan (Daniel)
**Status:** Approved

---

## Overview

Rebuild the 02ai website from a single-page B2B consulting landing page into a full personal brand + content hub. The site becomes the SEO flywheel: content feeds guides, guides rank on Google, Google sends traffic, traffic builds audience.

**Current state:** Plain HTML/CSS/JS landing page ("From Zero to AI") selling B2B consulting services. Dark hero with Three.js particle sphere, blue accents, Sora/Jakarta Sans fonts.

**Target state:** Next.js multi-page site with guides system, homepage focused on personal brand + empowerment, consulting preserved as a service page.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Content:** MDX (guides authored in markdown with components)
- **Styling:** Tailwind CSS
- **3D:** Three.js (particle sphere, ported as client component)
- **Deploy:** Vercel
- **Fonts:** Sora + Plus Jakarta Sans (kept from current site)

---

## Site Map

```
/                     ← Homepage (personal brand, empowerment, content-first)
/guides               ← Guides hub (all guides, filterable by pillar)
/guides/[slug]        ← Individual guide page (SSG from MDX)
/services             ← Consulting page (adapted from current site)
```

---

## Navigation

```
[02ai logo]    Guides    Services    [Follow on Instagram →]
```

- Minimal: two content links + one CTA button
- Sticky on scroll
- Mobile: hamburger menu

---

## Homepage Layout

Top to bottom:

1. **Hero** — Three.js particle sphere + empowerment message
   - "Learn AI. Build leverage. Don't get left behind."
   - Subtext: "You won't be replaced by AI. You'll be replaced by someone who uses it."
   - CTAs: [Follow on Instagram] [Read the Guides]

2. **Mission Strip** — Short punchy separator
   - "Practical AI literacy for everyone. Not hype. Not fear. Just leverage."

3. **Latest Guides** — 3-4 guide cards
   - Links to /guides for "View all"

4. **Content Pillars** — 5 pillars as navigable cards
   - Start Here | AI That Works | Prompts | Safety | Real Examples
   - Each links to filtered /guides view

5. **Work With Me** — Subtle consulting nudge
   - "Need help implementing AI in your business? I work with a handful of companies at a time."
   - [Book a call →]

6. **Follow CTA** — Social links
   - "New guides every week. Follow along."
   - Instagram / TikTok / YouTube (placeholder links)

7. **Footer**

---

## Guides System

### /guides Hub

- Header: "Guides" + subtitle
- Pillar filter tabs: All | Start Here | AI That Works | Prompts | Safety | Real Examples
- Grid of guide cards (thumbnail, title, pillar tag, TL;DR line)

### /guides/[slug] Individual Guide

1. Back link + pillar tag
2. SEO-friendly H1 title
3. Video embed (YouTube/IG/TikTok, responsive)
4. TL;DR bullet points (3-5 key takeaways)
5. Article summary (structured write-up with headings, short paragraphs)
6. Full transcript (collapsible section)
7. Related guides (2-3 cards)
8. Follow CTA

### Guide Authoring (MDX)

Guides are MDX files in the content directory with frontmatter:

```yaml
---
title: "Getting Started with Claude Code"
slug: "getting-started-claude-code"
pillar: "start-here"
tldr:
  - "Download Claude Code from the terminal"
  - "Give it context about your project"
  - "Ask it to automate one thing"
video: "https://youtube.com/watch?v=..."
relatedGuides: ["first-prompt", "giving-context"]
date: "2026-03-05"
---
```

### Content Pillars

1. **Start Here** — Beginner setup + first win
2. **AI That Works** — Workflows, delegation, "do the task"
3. **Prompts** — Templates that actually work
4. **Safety** — Permissions, secrets, reliability
5. **Real Examples** — Work / business / build / life admin

### The Flywheel

1. Post a reel → script lives in CC/content/scripts/
2. SEO researcher finds the keyword angle
3. Content writer expands it into a guide MDX file
4. Site updater agent publishes it
5. Google indexes it → traffic → followers → more content ideas

---

## Services Page

Adapted from current site. Keeps all strong sections:

1. **Header** — "Work with 02ai" + subtitle + [Book a call →]
2. **Stats Ribbon** — Kept (87% productivity, 30% ROI, etc. with source links)
3. **The Problem** — Glass cards (no expertise, pilot graveyard, etc.)
4. **What I Do** — 3 service cards (Audit, Implementation, Optimization)
5. **How It Works** — 4-step journey (Discovery → Audit → Sprint → Scale)
6. **Fit Check** — Great fit / Not a fit
7. **Book a Call CTA** — Calendly embed or link

---

## Visual Design

Carried forward from current site:

- Dark background (#0a0a0a or similar)
- Blue accent colors
- Three.js particle sphere in hero
- Sora (headings) + Plus Jakarta Sans (body)
- Glass-morphism cards
- Scroll-triggered animations
- Minimal, calm, "dojo-like" feel

---

## Components

| Component | Type | Purpose |
|-----------|------|---------|
| HeroSphere | Client | Three.js particle sphere |
| Nav | Server + Client | Sticky nav with mobile toggle |
| Footer | Server | Brand + social links |
| GuideCard | Server | Thumbnail, title, pillar, TL;DR |
| VideoEmbed | Client | Responsive YouTube/IG/TikTok embed |
| Transcript | Client | Collapsible transcript section |
| PillarFilter | Client | Tab-style filter on /guides |
| StatsRibbon | Client | Animated counters (from current site) |

---

## File Structure

```
website/
├── app/
│   ├── page.tsx              ← Homepage
│   ├── layout.tsx            ← Root layout (nav, footer, fonts)
│   ├── globals.css           ← Global styles + Tailwind
│   ├── guides/
│   │   ├── page.tsx          ← Guides hub
│   │   └── [slug]/
│   │       └── page.tsx      ← Individual guide (SSG)
│   └── services/
│       └── page.tsx          ← Consulting page
├── components/
│   ├── HeroSphere.tsx
│   ├── Nav.tsx
│   ├── Footer.tsx
│   ├── GuideCard.tsx
│   ├── VideoEmbed.tsx
│   ├── Transcript.tsx
│   ├── PillarFilter.tsx
│   └── StatsRibbon.tsx
├── content/
│   └── guides/               ← MDX files (one per guide)
├── lib/
│   └── guides.ts             ← Guide loading/metadata utilities
├── public/
│   └── (static assets)
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## Social Links (Placeholders)

All social CTAs use placeholder URLs until accounts are set up:

- Instagram: `#instagram`
- TikTok: `#tiktok`
- YouTube: `#youtube`

---

## Design Principles

- **Content-first:** Guides are immediately visible, not buried
- **Trust-building:** Stats backed by sources, authentic voice
- **One CTA per section:** Don't overwhelm
- **Mobile-first:** Design for phone, enhance for desktop
- **Fast:** SSG for all guide pages, minimal client JS
- **SEO:** Proper meta tags, structured data, clean URLs
