---
version: 1
slug: "src-companion-app-jsx"
primary_target: "src/companion/App.jsx"
related_targets: ["src/companion/WiringPlayer.jsx","src/companion/Fallback.jsx"]
---

# Phone companion (companion.html)

Scope: the whole phone companion: app shell, waiting state, wiring step player, fallback slide card, rewind flow.
Mode: Operate (the camper completes a wiring task while following a live lesson).
Direction: pinned by the user, Material Design 3 Expressive. No concept roll; seed: none (direction pinned by brief).

## Direction contract
THESIS: The phone is a live instrument panel for the current slide, built from real M3 Expressive components. It refuses the "mini slide" arrangement (title card + body text) and the generic dark-tech look.
OWN-WORLD: M3 Fidelity scheme from ComCamp green #22d31e (primaryContainer keeps the exact brand green), light and dark from prefers-color-scheme. Roboto Flex + Noto Sans Thai. M3 corner tokens up to 48dp for hero containers, full-round controls, tonal surfaces instead of borders, M3 Expressive springs.
STORY: Camper scans, sees they are live and where the lesson is, does the current wire with its pin unmistakable, ticks it off, can step back through the lesson and return with one tap.
FIRST VIEWPORT: Top app bar: slide position and title, connection as an assist chip, under it a wavy linear progress of the presenter's position through the deck. Below, the board stage in a 28dp container filling the width, then the current step as headline text with its safety alert in an error container. Bottom: floating toolbar with prev, page indicator, next; extended FAB "กลับไปหน้าวิทยากร" appears above it when rewound.
FORM: M3 Expressive components: wavy progress indicator, floating toolbar, extended FAB, assist chip, list with checkboxes, loading indicator.
SIGNATURE: Lesson progress drawn as the M3E wavy progress indicator: it waves while following live and goes flat when the camper rewinds, so "am I live?" is answered by motion. Waiting state uses the M3E shape-morphing loading indicator.
