# CLAUDE.md

## Project: 02ai Website + Content → SEO Flywheel

### Owner

- Dandan (Daniel)
- Brand(s): 02ai (company), "From 02ai" (publishing voice sometimes)

### Mission

Teach normal people how to use AI (especially Claude + Claude Code) as leverage so they don't get left behind—and so they gain agency to build, pivot, and create options.

This is not hype content. It's practical AI literacy.

---

## Core Thesis (use in copy + structure)

- AI is accelerating fast.
- You won't be replaced by AI.
- You'll be replaced (or outcompeted) by someone who knows how to use it.

The goal is empowerment: help people start and keep building competence.

---

## Audience (broad, not niche)

This is for:

- People with jobs who feel behind
- Business owners trying to remove admin / scale
- Entrepreneurs who want to build prototypes, websites, workflows
- Anyone who wants more agency and a calmer future

Avoid writing only to "technical people" or only to "finance." Speak broadly while staying concrete.

---

## Voice + Tone (important)

### How it should sound

- Like Dandan speaks: direct, human, slightly intense, "bro this is real" energy but not cringe
- Heart-forward: you can feel the care
- Practical: always give a next step

### What to avoid

- Manipulative/doomer language ("the end is coming")
- Over-claiming capabilities ("connects to anything," "replaces every job")
- Corporate/SEO-stuffed tone

### Credibility rule

Do not claim Claude/Claude Code connects to Gmail/spreadsheets/databases unless:

- we are explicitly describing an integration we actually support, OR
- we clearly label it as "possible with integrations/engineering."

---

## Primary Goal of Website

Convert social attention into:

1. Trust ("this person knows it + cares")
2. Action ("start here")
3. A long-term discoverability engine (SEO)

### Primary CTA

- Follow on Instagram/TikTok (and optionally subscribe to email later)

### Secondary CTA

- Read Guides (Articles)

---

## Website UX Principles

- Minimal, calm, dojo-like
- Warm urgency (no panic)
- Clear navigation
- Fast load
- Mobile-first

---

## Key Feature: Guides / Articles System (SEO engine)

We need a Guides section that turns each video into a searchable page.

### Required pages

- /guides (hub / index)
- /guides/[slug] (individual guide)

### Each guide must include

1. SEO-friendly title (H1)
2. Video embed or link (YouTube/IG/TikTok)
3. TL;DR / Key steps (bullets)
4. Cleaned transcript (readable, headings, short paras)
5. Internal links to 2+ related guides

### Content approach

- Not raw transcript dumps.
- Start with a short structured article summary; transcript below for completeness.

---

## Content Pillars (we'll evolve these, but start here)

1. Start here (beginner setup + first win)
2. AI that does work (workflows, delegation, "do the task")
3. Prompts that don't suck (templates)
4. Mistakes & safety (permissions, secrets, reliability)
5. Real examples across life buckets: work / business / build / life admin

---

## "First Reel" Core Script (reference)

Core hook angle:
"You've heard about Claude Code. Here's why you should actually care..."

Core actions to teach:

- Download Claude (or Claude Code)
- Give context
- Ask: "What are 3 tasks in my job you could automate first—and what's the first step?"

We post ~3x/week:

- Talking reel
- Text-heavy reel/carousel
- Short tip

---

## Engineering / Implementation Guardrails

- Extend existing codebase. Do not rewrite the site from scratch.
- Keep styling consistent with existing design system.
- No heavy new dependencies unless necessary.
- After changes, run build/dev and fix errors.

### Definition of Done (for any change)

- Site runs locally (npm run dev and/or npm run build)
- No broken links
- Mobile layout OK
- New pages are reachable from nav/hub

---

## CC Workspace Structure

This repo is organized by independent action streams:

- `website/` — 02ai site codebase (symlinked from secondbrain)
- `content/` — content calendar, ideas, scripts, assets
- `agents/` — custom Claude agents (content-writer, seo-researcher, market-research, site-updater)
- `clients/` — client projects (one subfolder per client)
- `products/` — digital products (courses, templates)
- `plan/` — strategy docs (roadmap, revenue, weekly focus, designs)
- `docs/plans/` — design docs and implementation plans
- `vault-link.md` — path to Obsidian vault (read-only connection)

See `docs/plans/2026-03-01-cc-empire-structure-design.md` for full design rationale.
