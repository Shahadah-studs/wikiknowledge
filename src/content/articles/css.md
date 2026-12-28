---
title: "CSS"
summary: "Cascading Style Sheets (CSS) is a style sheet language used for specifying the visual presentation, layout, colors, and typography of documents written in HTML."
topics: ["Web", "Programming", "Design"]
lastUpdated: "December 28, 2026"
infobox:
  caption: "Styling layer of the Web"
  facts:
    Full Name: "Cascading Style Sheets"
    First Proposed: "1994 (Håkon Wium Lie)"
    File Extension: ".css"
    Standardized By: "W3C"
---

## Overview

**CSS (Cascading Style Sheets)** controls how web pages look across desktop monitors, tablets, and mobile screens. While [HTML](/wikiknowledge/article/html) defines the structure and meaning of content, CSS governs colors, spacing, fonts, animations, and responsive grid layouts.

## How the "Cascade" Works

The word **Cascading** refers to the priority rules browsers use when multiple style rules target the same HTML element:
1. **Origin & Importance:** Author styles override default browser styles, while `!important` flags take highest priority.
2. **Specificity:** More targeted selectors (such as an `#id`) override broader ones (such as a `.class` or tag name).
3. **Source Order:** When two rules have equal weight, the rule written later in the file wins.

## Modern Layout Systems

### Flexbox
**CSS Flexbox** arranges items in a single row or column, making it ideal for navigation bars, button groups, and centered hero sections.

### CSS Grid
**CSS Grid** provides a two-dimensional row-and-column layout engine, allowing complex encyclopedia pages—like WikiKnowledge's three-column article view—to adapt cleanly to any screen size.
