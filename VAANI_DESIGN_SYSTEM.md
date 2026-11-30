# VAANI – Editorial SaaS Design System

**Project:** `C:\Users\anbuc\.gemini\antigravity\scratch\vaani`

## 1. Color Tokens (`static/css/vaani.css`)
- **Obsidian / Dark Surfaces:** `#141416` (`--wispr-obsidian`) — Welcome hero, sidebar, active filter pills
- **Warm Cream Canvas:** `#FAF8F5` (`--wispr-cream`) — Workspace background
- **Elevated Cards:** `#FFFFFF` (`--wispr-card`) with `1px solid #E7E5E4` (`--wispr-border`)
- **VAANI Lavender & Violet:** `#C4B5FD` (`--wispr-lavender`), `#8B5CF6` (`--wispr-violet`), `#7C3AED` / `#6D28D9` (primary CTA & voice pill)
- **Warm Amber Accent:** `#F59E0B` (`--wispr-amber`) — Order count badges & highlights
- **Semantic Icon Tokens:** `--icon-primary` (`#7C3AED`), `--icon-neutral` (`#57534E`), `--icon-success` (`#10B981`), `--icon-warning` (`#D97706`), `--icon-error` (`#DC2626`)

## 2. Typography & Iconography
- **Headings:** `Poppins` (`700`–`800`)
- **Body & UI:** `Inter` (`400`–`600`) with `font-variant-numeric: tabular-nums` on KPI metrics
- **Brand Logo:** `static/img/vaani-logo.png` strictly constrained to `40×40px` (`object-fit: contain`, `border-radius: 10px`) paired with `VAANI` wordmark
- **Icons:** Lucide SVG system (`static/js/icons.js`, `1.9px` round stroke, zero UI emojis)
- **Characters:** `static/img/vaani-characters.png` 6-character lineup + CSS sprite portraits (`vaani`, `meera`, `anu`, `kavya`, `priya`, `lakshmi`)
