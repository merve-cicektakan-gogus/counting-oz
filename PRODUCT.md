# Counting Oz — Product Brain

> This file is the single source of truth for the product. All skills read from it. Update it whenever vision, positioning, or user understanding evolves.

---

## Vision

A beautiful, dead-simple countdown tracker that helps people feel connected to the moments that matter — birthdays, anniversaries, and milestones — without needing a calendar app or a reminder habit.

## Problem We Solve

People forget important dates, or remember too late. Existing apps are either too complex (full calendar apps) or too basic (just a countdown timer). Counting Oz sits in the middle: focused, delightful, personal.

## Target User

**Primary:** People who care deeply about maintaining personal relationships — they remember to call, but forget the exact date.
- Age: 25–45
- Device: iPhone (iOS Safari PWA)
- Tech comfort: Consumer-level (not developers)
- Motivation: Never miss a birthday again; feel prepared for important days

**Secondary:** People who track personal milestones (sobriety dates, anniversaries, goals)

## North Star Metric

**% of users who receive at least one notification within 7 days of install**
(Measures whether the core loop — add event → get reminded — is working)

## Positioning

> "The countdown app that actually feels personal."

Competitors (Days Until, etc.) are functional but cold. Counting Oz uses colour, warmth, and simplicity to make every event feel like it matters.

## Principles

1. **One tap to value** — Adding an event should take under 30 seconds
2. **Personal, not utilitarian** — Every event has a colour and feels like yours
3. **No clutter** — If a feature doesn't serve the countdown, it doesn't belong in v1
4. **iOS-native feel** — Soft, rounded, system fonts. Feels like it shipped with the phone

## Platform

- Progressive Web App (PWA) — iOS Safari, Add to Home Screen
- Tech stack: Vite + React + Tailwind CSS + vite-plugin-pwa
- Storage: localStorage (no backend, no login in v1)

---

*Last updated: 2026-03-26*
