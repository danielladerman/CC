# CC Empire Scaffold — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Set up the full CC folder structure, seed all foundational files, connect the existing website codebase, locate and link the Obsidian vault, and initialize git — so the empire is ready to operate.

**Architecture:** Flat "streams" folder structure where each top-level folder is an independent workstream. Existing website (plain HTML/CSS/JS from secondbrain/projects/ai-transformation) gets symlinked into CC/website/. Obsidian vault gets referenced via vault-link.md. Plan files are seeded with real content based on the approved design doc.

**Tech Stack:** Shell (folder/file creation), Markdown (all docs), Git (version control), symlinks (website connection)

---

### Task 1: Create the Full Folder Structure

**Files:**
- Create: `content/scripts/` (directory)
- Create: `content/assets/` (directory)
- Create: `agents/content-writer/` (directory)
- Create: `agents/seo-researcher/` (directory)
- Create: `agents/market-research/` (directory)
- Create: `agents/site-updater/` (directory)
- Create: `clients/` (directory)
- Create: `products/courses/` (directory)
- Create: `products/templates/` (directory)
- Create: `plan/designs/` (directory)

**Step 1: Create all directories**

```bash
cd /Users/danielladerman/Desktop/CC
mkdir -p content/scripts content/assets
mkdir -p agents/content-writer agents/seo-researcher agents/market-research agents/site-updater
mkdir -p clients
mkdir -p products/courses products/templates
mkdir -p plan/designs
```

**Step 2: Verify structure**

```bash
find /Users/danielladerman/Desktop/CC -type d | sort
```

Expected: All directories listed matching the design doc structure.

---

### Task 2: Seed the Content Stream Files

**Files:**
- Create: `content/calendar.md`
- Create: `content/ideas.md`

**Step 1: Create calendar.md**

```markdown
# Content Calendar

## This Week
- [ ] Mon: _topic TBD_
- [ ] Wed: _topic TBD_
- [ ] Fri: _topic TBD_

## Next Week
- (plan by Sunday night)

---

## Posted
<!-- Log completed posts here: -->
<!-- - [x] YYYY-MM-DD — Type — "Title" -->
```

**Step 2: Create ideas.md**

```markdown
# Content Ideas

Drop anything here. No filtering. Raw ideas only.

---

- "You won't be replaced by AI — you'll be replaced by someone who uses it"
- Claude Code walkthrough: first 5 minutes
- "Stop using ChatGPT like Google" — what most people get wrong
- Reel: someone getting their first Claude win live
- Carousel: common AI mistakes by job type
- "3 prompts that actually work" (not the clickbait ones)
- What Claude Code actually is (for people who've never seen a terminal)
- "Give it context" — the one skill that changes everything
```

---

### Task 3: Seed the Plan Stream Files

**Files:**
- Create: `plan/roadmap.md`
- Create: `plan/revenue.md`
- Create: `plan/weekly-focus.md`

**Step 1: Create roadmap.md**

```markdown
# Roadmap

## Phase 1 — NOW
> Website rebuild + content system + first guides

- [ ] Rebuild 02ai website (upgrade from landing page to full content hub)
- [ ] Set up guides system (/guides hub + /guides/[slug] pages)
- [ ] Create first 10 guides from existing/new video content
- [ ] Content workflow running (calendar → scripts → post)
- [ ] Build Content Writer agent
- [ ] Start posting 3x/week consistently

## Phase 2 — NEXT
> Agents operational + rhythm locked + first client

- [ ] All 4 agents operational (content-writer, seo-researcher, market-research, site-updater)
- [ ] Content rhythm locked and consistent for 4+ weeks
- [ ] Land first client project
- [ ] SEO researcher feeding guide pipeline weekly

## Phase 3 — LATER
> Products + dashboard + scale

- [ ] Launch first digital product (course or template pack)
- [ ] Build content dashboard (visual calendar, analytics)
- [ ] Scale client work
- [ ] Explore additional revenue streams (brand deals, sponsorships, affiliate)
```

**Step 2: Create revenue.md**

```markdown
# Revenue Strategy

Three tracks running simultaneously.

---

## Track 1: Audience → Monetization
**Path:** Content → followers → trust → money

- Build following on Instagram + TikTok
- Post 3x/week minimum
- Monetize via: brand deals, sponsorships, affiliate links
- **First milestone:** 1,000 engaged followers

## Track 2: Client Work
**Path:** Reputation → inbound → projects → revenue

- Build websites and AI tooling for businesses
- Use 02ai content as proof of competence
- Start with network, expand to inbound
- **First milestone:** Land first paying client

## Track 3: Digital Products
**Path:** Knowledge → package → sell

- Courses on AI/Claude Code for beginners
- Template packs (prompts, workflows, setups)
- Paid guides (deeper than free content)
- **First milestone:** One product listed for sale
```

**Step 3: Create weekly-focus.md**

```markdown
# Weekly Focus

_Check this Monday morning. Three priorities max._

## Week of 2026-03-03

1. **Set up CC folder structure** — get the empire launchpad operational
2. **Assess existing website** — decide what to keep, what to rebuild
3. **Draft first 3 content ideas** — pick topics, write outlines

---

## Previous Weeks
<!-- Move completed weeks here for reference -->
```

---

### Task 4: Connect the Existing Website

**Files:**
- Create: symlink at `website/` → existing codebase

**Step 1: Confirm the latest site version**

```bash
ls /Users/danielladerman/Desktop/secondbrain/projects/ai-transformation/landing-page-v5/
```

Expected: `index.html`, `script.js`, `style.css` (plain HTML/CSS/JS site, Three.js sphere, "From Zero to AI" branding).

**Step 2: Create symlink**

```bash
cd /Users/danielladerman/Desktop/CC
ln -s /Users/danielladerman/Desktop/secondbrain/projects/ai-transformation/landing-page-v5 website
```

**Step 3: Verify symlink works**

```bash
ls -la /Users/danielladerman/Desktop/CC/website/
```

Expected: Shows contents of landing-page-v5 through the symlink.

**Note:** If Dandan wants to move (not symlink) the website into CC later, we can do that. Symlink is non-destructive for now and keeps the secondbrain repo intact.

---

### Task 5: Locate and Link the Obsidian Vault

**Files:**
- Create: `vault-link.md`

**Step 1: Ask Dandan for the vault path**

The automated search couldn't locate the Obsidian vault on iCloud. We need to ask:

> "Open Obsidian → Settings → About (or Files & Links) → look for 'Vault path'. Paste it here."

Alternative: Check Finder → iCloud Drive → look for the Obsidian folder name.

**Step 2: Create vault-link.md with the actual path**

```markdown
# Obsidian Vault Link

**Path:** /Users/danielladerman/Library/Mobile Documents/iCloud~md~obsidian/Documents/<VAULT_NAME>

## Rules
- CC reads from the vault. Never writes to it.
- Agents pull: personal story, voice/tone reference, raw ideas, existing research.
- Obsidian = brain. CC = hands.
```

Replace `<VAULT_NAME>` with the actual vault folder name.

**Step 3: Verify the path is accessible**

```bash
ls "<vault_path>" | head -10
```

Expected: Obsidian vault contents (folders, .md files).

---

### Task 6: Create .gitignore and Initialize Git

**Files:**
- Create: `.gitignore`

**Step 1: Create .gitignore**

```
# Secrets
.env

# OS files
.DS_Store
Thumbs.db

# Node (for website/)
node_modules/
dist/

# Assets (large files — track selectively)
content/assets/*.mp4
content/assets/*.mov

# Obsidian vault is external
# (referenced via vault-link.md, not stored here)
```

**Step 2: Initialize git repo**

```bash
cd /Users/danielladerman/Desktop/CC
git init
git add -A
git commit -m "feat: scaffold CC empire — streams folder structure, plan docs, content workflow"
```

**Step 3: Verify clean state**

```bash
git status
git log --oneline
```

Expected: Clean working tree, one initial commit.

---

### Task 7: Seed Agent README Files

**Files:**
- Create: `agents/content-writer/README.md`
- Create: `agents/seo-researcher/README.md`
- Create: `agents/market-research/README.md`
- Create: `agents/site-updater/README.md`

**Step 1: Create a README in each agent folder**

Each README should describe:
- What the agent does
- What inputs it needs
- What outputs it produces
- Build priority

**content-writer/README.md:**
```markdown
# Content Writer Agent

**Priority:** 1 (build first)
**Status:** Not built yet

## Purpose
Drafts content (reel scripts, carousel text, guide summaries) in Dandan's voice.

## Inputs
- Topic or idea from `content/ideas.md`
- Voice/tone reference from Obsidian vault
- Content type (reel, carousel, short tip, guide)

## Outputs
- Draft script saved to `content/scripts/YYYY-MM-DD-slug.md`

## Notes
- Must sound like Dandan: direct, human, caring, practical
- Never use doomer language or over-claim AI capabilities
- Always include a next step for the reader/viewer
```

**seo-researcher/README.md:**
```markdown
# SEO Researcher Agent

**Priority:** 2
**Status:** Not built yet

## Purpose
Finds keywords and topics people are searching for related to AI, Claude, Claude Code. Outputs guide briefs that feed the website.

## Inputs
- Content pillars from CLAUDE.md
- Current guides already published

## Outputs
- Keyword briefs with: title suggestion, target keyword, search intent, outline
```

**market-research/README.md:**
```markdown
# Market Research Agent

**Priority:** 3
**Status:** Not built yet

## Purpose
Scans what other AI creators are posting, tracks AI news and trends worth covering.

## Inputs
- List of competitor accounts/channels
- AI news sources

## Outputs
- Weekly brief: top trends, content opportunities, competitor moves
```

**site-updater/README.md:**
```markdown
# Site Updater Agent

**Priority:** 4
**Status:** Not built yet

## Purpose
Takes a finished guide and publishes it to the website. Creates the page, runs build, verifies it works.

## Inputs
- Finished guide (title, summary, transcript, video link, related guides)

## Outputs
- New guide page at /guides/[slug]
- Updated guides hub at /guides
- Build passes, no broken links
```

**Step 2: Commit**

```bash
git add agents/
git commit -m "docs: add agent READMEs with specs and build priorities"
```

---

### Task 8: Update CLAUDE.md with Folder Map

**Files:**
- Modify: `CLAUDE.md` (add a section referencing the folder structure)

**Step 1: Add folder reference section to CLAUDE.md**

Append after the Engineering / Implementation Guardrails section:

```markdown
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
```

**Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: add workspace structure reference to CLAUDE.md"
```

---

## Summary

| Task | What | Time |
|------|------|------|
| 1 | Create folder structure | ~2 min |
| 2 | Seed content stream files | ~3 min |
| 3 | Seed plan stream files | ~5 min |
| 4 | Connect existing website (symlink) | ~2 min |
| 5 | Locate + link Obsidian vault | ~3 min (needs user input) |
| 6 | Init git + .gitignore | ~2 min |
| 7 | Agent README specs | ~5 min |
| 8 | Update CLAUDE.md with folder map | ~2 min |

**Total: 8 tasks, all scaffolding. After this, the CC empire is operational and ready for Phase 1 work (website rebuild + content system).**
