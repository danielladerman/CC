# Branded Website Guide — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a reel script and full guide article for "How to Build a Website That's Actually Yours (Not AI Slop)"

**Architecture:** Two content files — a reel script (markdown) and a guide (MDX with frontmatter). The guide MDX follows the format defined in the website rebuild design doc so it's ready to render once the guides system is built.

**Tech Stack:** Markdown, MDX, YAML frontmatter

---

### Task 1: Create the Reel Script

**Files:**
- Create: `content/scripts/branded-website-not-ai-slop.md`

**Step 1: Write the reel script**

Create `content/scripts/branded-website-not-ai-slop.md` with the following content:

```markdown
# How to Build a Website That's Actually Yours (Not AI Slop)

**Format:** Talking reel (~60-90 seconds)
**Pillar:** Real Examples
**Hook style:** Problem → framework → CTA

---

## Hook (0-5s)

"Everyone's building websites with AI and they all look the same. Here's why yours doesn't have to."

## Body (5-50s)

"The reason AI websites look like slop is because people skip the creative decisions and let AI pick everything. Here's what I do instead — with every client:

**One** — I sit down with Claude and we have a conversation about the business. What it's about, who it's for, what it should feel like. Claude asks questions back. It's collaborative.

**Two** — I go to Figma's resource library and pick three things: a color combination, a font pairing, and a layout style. That's your brand DNA right there.

**Three** — I look at competitor websites. What do I like? What don't I like? I screenshot the good parts.

**Four** — I browse template sites — Wix, Kimi — not to copy, but to grab specific elements. A hero I like, a card layout, a navigation style.

**Five** — I feed ALL of that to Claude. The vision, the design choices, the screenshots, everything. Then I tell it to build four or five different versions. Claude spins up multiple frontend designers — actual sub-agents — and each one builds a different variation. The randomness is the point.

**Six** — I pick the best pieces from each version, mix them together, and then I keep talking to Claude to polish it. 'Make this bigger.' 'Swap that layout in.' 'Add animation here.' The whole thing is a conversation."

## Close (50-60s)

"You be the creative director. Let Claude be the builder. That's how you get a site that's actually yours."

## CTA

"Follow for more — I break down exactly how to do this stuff every week."

---

## Notes

- Show screen recordings of Figma resource library during Step 2
- Flash competitor website screenshots during Step 3
- Show Claude spinning up agents during Step 5 (screen recording)
- Show before/after of a real client site if possible
- Keep energy direct + confident — "bro this is real" energy, not salesy
```

**Step 2: Commit**

```bash
git add content/scripts/branded-website-not-ai-slop.md
git commit -m "content: add reel script for branded website guide"
```

---

### Task 2: Create the Guide MDX File

**Files:**
- Create: `website/content/guides/build-a-branded-website-not-ai-slop.mdx`

**Step 1: Create the guides content directory**

```bash
mkdir -p website/content/guides
```

**Step 2: Write the guide MDX**

Create `website/content/guides/build-a-branded-website-not-ai-slop.mdx` with full frontmatter and article content. The guide must include:

- YAML frontmatter matching the schema from the website rebuild design doc
- TL;DR bullet points (5 items)
- Full article with each of the 6 framework steps as H2 sections
- Each step: 1-2 paragraphs of explanation + actionable instruction
- Links to external resources (Figma resource library, Wix templates, Kimi)
- Closing section reinforcing the key message

Frontmatter:

```yaml
---
title: "How to Build a Website That's Actually Yours (Not AI Slop)"
slug: "build-a-branded-website-not-ai-slop"
pillar: "real-examples"
tldr:
  - "You make the creative decisions — AI executes them"
  - "Start with vision, then pick colors, fonts, and layout from Figma's resource library"
  - "Study competitors and browse templates for inspiration elements"
  - "Feed everything to Claude — it spins up multiple frontend designers to build variations"
  - "Mix the best elements, then polish through conversation until it's right"
video: ""
relatedGuides: []
date: "2026-03-01"
---
```

Article body structure:

```markdown
## Why Most AI Websites Look the Same

Most people who build a website with AI skip straight to "build me a website" and let the AI make every creative decision. The result: generic layouts, default color schemes, and that unmistakable "AI slop" feel. Every site looks like it came from the same template.

The fix isn't to avoid AI. It's to be the creative director and let AI be the builder.

Here's the exact process I use with clients to build websites that look and feel like *theirs*.

## Step 1: Define Your Vision

Start by having a conversation with Claude about your business or project. Don't just say "build me a website" — talk about it like you would to a friend:

- What does your business do?
- Who is it for?
- What feeling should someone get when they land on your site?
- What's the personality — clean and minimal? Bold and energetic? Warm and approachable?

Claude will ask you questions back. That's the point. You're thinking out loud together. By the end of this conversation, Claude understands the *theme* of your site — and so do you, probably better than when you started.

## Step 2: Pick Your Design Ingredients

Go to [Figma's resource library](https://www.figma.com/resource-library/color-combinations/) and choose three things:

1. **A color combination** — scroll through until something matches the vibe you described in Step 1. Don't overthink it. You're picking a direction, not a final palette.
2. **A font pairing** — same idea. Find one that feels like your brand. Rounded and friendly? Sharp and professional? Elegant and editorial?
3. **A layout style** — look at how different sites structure their pages. Do you want a big hero image? Cards? Lots of whitespace? Minimal?

This is your brand DNA. It's not a full brand guide — it's just enough creative direction to keep AI from defaulting to generic.

## Step 3: Study Your Competitors

Open 2-3 competitor websites and take notes:

- What do you like about their site?
- What don't you like?
- What specific sections or elements stand out?

Screenshot the parts that resonate. You can even drop them into Figma to lay them out side by side and really compare. The goal isn't to copy anyone — it's to develop taste for what works in your space.

## Step 4: Browse for Inspiration

Now go wider. Browse template sites — not to pick a template, but to see what's possible and find specific elements you like:

- [Wix Templates](https://www.wix.com/website/templates) — huge variety across industries
- [Kimi](https://www.kimi.com/websites) — curated, modern designs

Look for specifics: a hero section that grabs you, a card layout that feels right, a navigation style you like, a footer that's clean. Save anything that catches your eye. You're building a mood board of elements, not picking one template to clone.

## Step 5: Feed It All to Claude

Now you bring everything together. Give Claude:

- Your vision and brand description from Step 1
- Your color combination, font pairing, and layout choices from Step 2
- Your competitor notes and screenshots from Step 3
- Your inspiration elements from Step 4

Tell Claude to evaluate the reference websites you've been looking at — what works visually, how they're structured, what makes them effective.

Add any extra context: if you want a character or mascot, if you want specific animations, if there are elements you definitely don't want.

Then tell Claude to **build 4-5 different variations of your site.** This is where it gets good. Claude uses the frontend designer skill and spins up multiple sub-agents — think of them as parallel frontend designers, each building their own interpretation of your brief. Because AI has natural randomness, each version comes out different. A different hero layout, different section ordering, different visual emphasis.

That's the whole point. You're not betting on one AI output. You're getting a portfolio of options.

## Step 6: Mix and Polish — It's Still a Conversation

Look through your variations and pick the best elements from each:

- "I like the hero from version 2"
- "The card layout from version 4 is better"
- "Version 1 has the best color implementation"

Tell Claude to combine them. Then keep talking:

- "Make this header bigger"
- "Swap the hero layout from version 3 in here"
- "Add an animation when this section scrolls into view"
- "This section feels too busy — simplify it"

The polish phase is the same conversational process as everything else. You're still the creative director. Claude is still the builder.

Add your real photos. Add your real content. Add your personality. And ship it.

## The Key Takeaway

The reason most AI-built websites look like slop isn't because AI is bad at building websites. It's because people skip the creative decisions. They hand AI a blank canvas and say "do something" — and AI does exactly that: something generic.

When you show up with a vision, real design choices, competitor research, and inspiration — you get a site that's actually yours. Not a template. Not slop. Something with genuine creative direction, built in a fraction of the time.

You be the creative director. Let Claude be the builder.
```

**Step 3: Commit**

```bash
git add website/content/guides/build-a-branded-website-not-ai-slop.mdx
git commit -m "content: add branded website guide (MDX)"
```

---

### Task 3: Update Content Tracking

**Files:**
- Modify: `content/ideas.md` — mark the idea as in progress / written
- Modify: `content/calendar.md` — optionally slot it into the calendar

**Step 1: Update ideas.md**

Change the line:
```
- Reel: How to build a branded website that doesn't feel like AI slop (the process/framework)
```
to:
```
- [x] Reel: How to build a branded website that doesn't feel like AI slop (the process/framework) → guide + script written
```

**Step 2: Commit**

```bash
git add content/ideas.md content/calendar.md
git commit -m "content: mark branded website guide idea as written"
```

---

### Task 4: Verify

**Step 1: Verify all files exist and are well-formed**

```bash
cat content/scripts/branded-website-not-ai-slop.md | head -5
cat website/content/guides/build-a-branded-website-not-ai-slop.mdx | head -15
```

Confirm: reel script has the hook, guide has valid YAML frontmatter.

**Step 2: Verify the site still builds**

```bash
cd website && npm run build
```

Expected: Build succeeds. The MDX file just sits in `content/guides/` — the site doesn't render it yet (that's the guides system from the website rebuild plan), so it shouldn't break anything.
