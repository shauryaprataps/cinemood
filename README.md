# 🎬 CineMood

> **Describe your mood, not the movie.**

CineMood is an AI-powered movie and TV show discovery platform that recommends what to watch based on **how you feel**, not just genres.

Instead of asking:

- "Show me action movies"

Users ask:

- "I'm eating dinner."
- "I want something that'll leave me speechless."
- "Suggest something mind-bending but not exhausting."
- "I'm watching with my parents."

CineMood understands the user's intent and recommends movies with transparent explanations.

---

# Vision

People spend more time deciding what to watch than actually watching.

Netflix gives thousands of choices.

IMDb gives information.

ChatGPT gives lists.

CineMood should become the product people instinctively open whenever they don't know what to watch.

The goal is to eliminate decision fatigue through intelligent, curated recommendations.

---

# Product Principles

## 1. Mood First

Users think in emotions and situations.

Not genres.

Everything should begin from the user's current mood.

---

## 2. Curated, Not Endless

CineMood should never overwhelm users.

Instead of showing hundreds of equal recommendations,

the experience should confidently recommend:

- One Hero Pick
- A few carefully chosen alternatives

Quality over quantity.

---

## 3. Explain Every Recommendation

Every recommendation should answer:

**Why this movie?**

Example:

> Perfect because you're looking for something relaxing while eating dinner. Its warm storytelling and gentle pacing make it an ideal companion.

Never recommend without context.

---

## 4. Human Experience

The interface should feel like advice from a cinephile.

Not an algorithm.

Not a database.

Not a chatbot.

---

## 5. Premium Experience

The UI should feel closer to

- Apple
- Spotify
- Letterboxd
- A24

than

- Netflix
- IMDb
- Generic SaaS dashboards

Large typography.

Generous whitespace.

Smooth motion.

Editorial layout.

Premium interactions.

---

# Current Status

Current implementation includes

- Marketing Landing Page
- Search Experience
- Recommendation Results
- Movie Details
- Collections
- Saved Movies
- History
- Profile

Everything currently uses mock data.

No backend has been integrated yet.

---

# Planned Roadmap

## Phase 1

Frontend Prototype

- Landing Page
- Search Experience
- Hero Recommendation
- Movie Details
- Collections

---

## Phase 2

Real Movie Database

- TMDb Integration
- 5,000+ Movies
- TV Shows
- Multiple Languages

---

## Phase 3

Recommendation Engine

- Mood Understanding
- Situation Understanding
- Ranking Engine
- AI Explanations

---

## Phase 4

Personalization

- Watch History
- Saved Preferences
- Recommendation Feedback
- Personalized Home

---

## Phase 5

Community

- User Lists
- Public Collections
- Reviews
- Friends

---

# Tech Stack

Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- shadcn/ui

State

- Zustand

Future Backend

- PostgreSQL
- Prisma
- TMDb API
- OpenAI (Intent Extraction)
- pgvector
- Vercel

---

# Project Structure

```
app/

components/

cards/
collections/
footer/
hero/
movie/
navbar/
profile/
search/
ui/

hooks/

lib/

store/

types/

public/
```

---

# Design System

## Colors

Background

```
#09090B
```

Surface

```
#141418
```

Card

```
#1B1B20
```

Accent

```
#F5C76B
```

Primary Text

```
#FFFFFF
```

Secondary Text

```
#A5A5A5
```

---

## Typography

Headings

Playfair Display

Body

Inter

---

## Motion

Use Framer Motion.

Animations should be

- smooth
- subtle
- premium

Avoid flashy effects.

---

# Development Rules

## DO

✅ Reuse existing components whenever possible.

✅ Keep components focused and reusable.

✅ Prefer composition over duplication.

✅ Maintain premium visual quality.

✅ Preserve accessibility.

✅ Write production-ready TypeScript.

✅ Keep animations meaningful.

---

## DON'T

❌ Don't redesign unrelated pages.

❌ Don't rewrite working code without reason.

❌ Don't introduce unnecessary dependencies.

❌ Don't create duplicate components.

❌ Don't build admin-dashboard style interfaces.

❌ Don't make CineMood feel like Netflix.

❌ Don't make CineMood feel like a chatbot.

---

# AI Contribution Guidelines

When modifying this project:

1. Read the existing architecture first.

2. Reuse components whenever possible.

3. Keep changes localized.

4. Explain affected files before generating code.

5. Prefer incremental improvements over rewrites.

6. Preserve the design language.

7. Optimize for user experience over implementation convenience.

---

# Long-Term Goal

CineMood should become the world's best movie discovery experience.

The product should make users feel:

> "This website understands exactly what I want to watch."

Every feature should move the product closer to that goal.
