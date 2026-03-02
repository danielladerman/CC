# Guide Design: How to Build a Website That's Actually Yours (Not AI Slop)

**Date:** 2026-03-01
**Owner:** Dandan (Daniel)
**Status:** Approved
**Pillar:** Real Examples

---

## Overview

A client-facing guide that doubles as SEO content. Walks someone through building a website with Claude that has genuine creative direction — not generic AI output. Primary use: hand to clients as "here's how we work together." Secondary use: lives on the site as a guide, optionally adapted into a reel.

---

## Deliverables

1. **Client-facing guide (MDX)** — `/guides/build-a-branded-website-not-ai-slop`
2. **Reel script (secondary)** — `content/scripts/branded-website-not-ai-slop.md`

---

## Guide Metadata

```yaml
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
```

---

## Target Audience

Anyone with Claude access, regardless of technical level. The process works whether you've never touched code or you're a seasoned builder. Claude handles the hard parts.

---

## Key Messaging

- **You** are the creative director. Claude is the builder.
- The reason most AI sites look like slop: people skip the design decisions and let AI default to generic.
- This process works regardless of technical skill — you just need Claude and opinions.

---

## The Framework (6 Steps)

### Step 1: Define Your Vision

Have a conversation with Claude about your business. Who it's for, what it does, what feeling you want. Claude asks questions back to understand the theme. This is collaborative — you're thinking out loud together.

### Step 2: Pick Your Design Ingredients

Go to Figma's resource library (https://www.figma.com/resource-library/color-combinations/) and choose three things:

1. A **color combination** that matches your vibe
2. A **font pairing** that feels like your brand
3. A **layout style** you like

This is your brand DNA — just enough to have real creative direction instead of letting AI pick defaults.

### Step 3: Study Your Competitors

Look at 2-3 competitor websites. Take notes:
- What do you like?
- What don't you like?
- Screenshot the parts that resonate
- Drop them into Figma to compare side by side and really evaluate

### Step 4: Browse for Inspiration

Go to template sites — not to copy, but to find specific elements you like:
- Wix templates (https://www.wix.com/website/templates)
- Kimi (https://www.kimi.com/websites)

Look for: a hero section, a card layout, a navigation style, a footer. Save anything that catches your eye.

### Step 5: Feed It All to Claude

Give Claude everything:
- Your vision from Step 1
- Your color, font, and layout choices from Step 2
- Your competitor notes and screenshots from Steps 3-4

Tell Claude to evaluate the reference websites visually and structurally. Add context about the business, what you want to convey, any special elements (characters, animations, etc.).

Then tell Claude to build 4-5 variations of your site. Claude uses the **frontend designer skill** and spins up multiple sub-agents — each one builds a different version. The randomness of AI means each variation comes out different. That's the whole point.

### Step 6: Mix and Polish (It's Still a Conversation)

Pick the best elements from each variation and combine them. Then keep talking to Claude:
- "Make this header bigger"
- "Swap the hero layout from version 3 in here"
- "Add an animation on scroll"
- "This section feels too busy — simplify it"

The polish phase is the same conversational process as everything else. Add your photos, your content, your personality. Ship it.

---

## Reel Script (Secondary)

~60 seconds. High-level hook version of the framework.

**Hook:** "Everyone's building websites with AI and they all look the same. Here's why yours doesn't have to."

**Body:** Hit each step in one sentence:
1. Talk to Claude about your vision
2. Pick colors, fonts, layout from Figma
3. Study your competitors — what you like and don't
4. Browse Wix/Kimi for element inspiration
5. Feed it all to Claude, tell it to build 4-5 versions
6. Mix the best parts, polish through conversation, ship

**Close:** "The reason AI sites look generic is because people skip the creative decisions. You be the creative director. Let Claude be the builder."

---

## Design Principles

- **Process-first:** Teach the framework, not just the result
- **Dual-purpose:** Works as client deliverable AND website content
- **Tool-agnostic where possible:** The process works even if someone uses a different AI — but Claude's sub-agent capability is the differentiator at Step 5
- **Empowering, not intimidating:** No terminal commands, no jargon — just "talk to Claude"
