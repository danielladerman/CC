# CC Empire Structure — Design Doc

**Date:** 2026-03-01
**Owner:** Dandan (Daniel)
**Status:** Approved

---

## Overview

CC (Content Creation + Claude Code) is Dandan's business command center. It's an action-first launchpad organized by independent workstreams ("streams"). Each folder is a zone you can jump into and start working immediately.

---

## Folder Structure

```
CC/
├── CLAUDE.md                      ← Master context for Claude Code
├── .env                           ← API keys, secrets (never committed)
├── vault-link.md                  ← Path to Obsidian vault on iCloud
│
├── website/                       ← 02ai site codebase (actual repo)
│
├── content/                       ← Daily creative workspace
│   ├── calendar.md                ← Rolling schedule + posted log
│   ├── ideas.md                   ← Raw ideas dump (unfiltered)
│   ├── scripts/                   ← One file per content piece in progress
│   └── assets/                    ← Thumbnails, images, clips
│
├── agents/                        ← Custom Claude agents & skills
│   ├── content-writer/            ← Drafts posts/scripts in Dandan's voice
│   ├── seo-researcher/            ← Keywords, guide titles, ranking briefs
│   ├── market-research/           ← Competitor scanning, AI news, trends
│   └── site-updater/              ← Publishes guides to the website
│
├── clients/                       ← Client projects (one subfolder per client)
│
├── products/                      ← Digital products
│   ├── courses/
│   └── templates/
│
└── plan/                          ← Strategic brain
    ├── roadmap.md                 ← Phased priorities across all streams
    ├── revenue.md                 ← 3 revenue tracks mapped out
    ├── weekly-focus.md            ← This week's top 3 priorities
    └── designs/                   ← Design docs for specific features
```

---

## Stream Descriptions

### website/
The 02ai website codebase. Existing repo (local + GitHub) will be moved or symlinked here. The site will be rebuilt from the current landing page into a full content hub with a guides/articles system for SEO.

### content/
Daily creative workspace. The flow:
1. Ideas land in `ideas.md` (manually or via Content Writer agent)
2. Pick an idea → create a script in `scripts/` (manually or via agent)
3. Log in `calendar.md` → post it
4. If it's a guide topic → also becomes a page in `website/`

Posting cadence: ~3x/week (talking reel, carousel/text-heavy, short tip).

### agents/
Custom Claude Code agents that do work autonomously. Build order by priority:
1. **Content Writer** — bottleneck relief, drafts in Dandan's voice
2. **SEO Researcher** — feeds the website guides engine with keyword briefs
3. **Market Research** — scans competitors, AI news, content opportunities
4. **Site Updater** — takes finished guides and pushes them to the website

### clients/
Empty and ready. Each client gets a subfolder. Zero overhead until needed.

### products/
Digital products: courses, templates, paid guides. Subfolder per type. Built out as products are developed.

### plan/
Strategic brain — for decisions, not archives.
- `roadmap.md`: Phase 1 (NOW) → Website + 10 guides + content system. Phase 2 (NEXT) → Agents operational, rhythm locked, first client. Phase 3 (LATER) → Digital products, dashboard, scaling.
- `revenue.md`: Three tracks — audience monetization, client work, digital products.
- `weekly-focus.md`: Top 3 priorities for the current week. Checked Monday.
- `designs/`: Detailed design docs for big features/projects.

---

## Obsidian Vault Connection

- Vault lives on iCloud (exact path stored in `vault-link.md`)
- CC reads from the vault; never writes to it
- Agents pull: personal story, voice/tone reference, raw ideas, existing research
- Rule: Obsidian = brain, CC = hands

---

## Revenue Strategy (3 Parallel Tracks)

1. **Audience** → followers → brand deals, sponsorships, affiliate income
2. **Client work** → building websites & AI tooling for businesses
3. **Products** → courses, templates, paid guides

All three run simultaneously from day one.

---

## Phased Roadmap

**Phase 1 — NOW:**
- Rebuild 02ai website with guides system
- Set up content/ workflow (calendar, ideas, scripts)
- Create first 10 guides from existing/new video content
- Build Content Writer agent
- Start posting 3x/week

**Phase 2 — NEXT:**
- All 4 agents operational
- Content rhythm locked and consistent
- Land first client project
- SEO researcher feeding guide pipeline

**Phase 3 — LATER:**
- Launch first digital product (course or template pack)
- Build content dashboard (visual calendar, analytics)
- Scale client work
- Explore additional revenue streams

---

## Design Principles

- **Action-first:** Every folder is a workspace you can jump into
- **Streams are independent:** No cross-dependencies between folders
- **Lean plan/:** Strategy docs only — when something becomes action, it moves to its stream
- **Extend, don't rewrite:** Build on existing website codebase
- **Voice consistency:** Everything public sounds like Dandan — direct, caring, practical
