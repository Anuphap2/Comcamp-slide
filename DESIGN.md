# DESIGN.md: phone companion (`companion.html`)

Scope: the audience phone view only (`src/companion/`). The projector deck follows `SLIDE_DESIGN_RULES.md`.

Material Design 3 Expressive. The phone explains the slide on the projector (wiring steps, what to look at). It never mirrors the slide.

## Colour

M3 `SchemeFidelity` from ComCamp green `#22d31e` (material-color-utilities). The seed stays as `primary-container` in both schemes. The theme follows `prefers-color-scheme`. Tokens are `--md-sys-color-*` in `src/companion/companion.css`. Use tokens only; no raw hex in components.

Surfaces are neutral, not tinted with the seed: the deck's light grey page with white cards, and near-black with lighter cards in the dark and on lab pages. A card is always lighter than the page. Green is for what can be pressed, where the student is, and what is live or right. It never tints a page, a card or a ticked row; a ticked row softens its text instead.

| Role | Light | Dark | Used for |
|---|---|---|---|
| primary | `#006e02` | `#4bf03e` | filled buttons, FAB, progress, checked boxes |
| primary-container | `#22d31e` | `#22d31e` | live chip, waiting robot's cookie, notice icon |
| secondary-container | `#9cf587` | `#016302` | tonal buttons, current checklist row, progress track |
| error-container | `#ffdad6` | `#93000a` | safety warnings (3.3 V, unplug USB) |
| surface | `#f4f4f6` | `#121316` | page, `theme-color` |
| surface-container | `#ffffff` | `#1f2024` | cards |
| surface-container-high | `#eceef2` | `#2a2b30` | buttons, text fields and tracks inside a card |
| inverse-surface | `#2e3036` | `#e3e4e9` | pin labels on the board photo |

All text/container pairs measure at least 4.5:1.

## Type

Roboto Flex for Latin (pin names, code, numbers) and Noto Sans Thai for Thai, split by `unicode-range`. Both are self-hosted from `@fontsource-variable`. Thai body line-height is 1.6 and headings 1.4–1.45, because tone marks need the room. Numbers use `tabular-nums`. Pin names stay Latin.

| Use | Size / weight |
|---|---|
| App bar title, waiting/notice heading | 22–24 / 650 |
| Current wiring step (the main reading line) | 24 / 650 |
| Body | 15–16 / 400 |
| Labels, counters, chips | 13–14 / 500–600 |

No eyebrow or kicker text above headings.

## Shape

Corner scale: 8 (chips), 12, 16 (cards inside cards, warnings, tonal buttons), 20, 28 (stage, step card, checklist), 32, full (toolbar, filled buttons). A pressed button dips to 0.97 and keeps its shape. That is the only press feedback besides the state layer and its ripple.

## Motion

UI motion stays under 300ms and does not overshoot. `--md-spring-fast-effects` is for what enters, leaves or changes colour; `--md-ease-move` is for what is already on screen and travels (the board, the pin ring, the picked tile). The overshooting springs, `--md-spring-fast-spatial` and `--md-spring-default-spatial`, belong to the waiting robot, which also keeps its own slower durations. Simulations (a servo, a door, current in a wire) take the time the real thing needs. Animate `transform` and `opacity`, not size or position. The lesson progress runs the default spatial spring itself (stiffness 380, damping 31), because taps can come faster than it settles. `prefers-reduced-motion` holds the wave still, turns off the press dip, the ping, and the draw-on, stands the waiting robot still, and makes the other transitions instant.

A page change follows the lesson. The old page slips 40px aside and is gone within 120ms while the new one arrives from the other side in 280ms, its title 40ms ahead of the rest. Going back mirrors it. The bar and the buttons stay still and live. Quiz and lab pages have their own colours, so on the way in and out of one the background fades over instead of flipping. `prefers-reduced-motion` keeps the fades and drops the movement; a browser without view transitions shows only the arrival.

## Components

- **App bar**: "หน้า n จาก N" and a status chip (connecting, connected, live, rewinding, reconnecting).
- **Slide title** (`Title.jsx`): the deck's own title at the top of the page, never cut short. A line ends only where a clause ends, so leave a space between the clauses of a deck title. A clause longer than the line still breaks inside.
- **Lesson progress (signature)** (`LessonProgress.jsx`): a wavy linear indicator, 4px thick, round at every end, with 4px between neighbours.
  - Following the presenter, the line is a wave. When the lesson moves it runs on for about 2 s and then rests. Nothing on the bar loops, because phones stay on this page all day.
  - The track ahead breaks where a part of the camp ends. The parts are the slide map's groups, in `src/lessonParts.js`.
  - Looking back, the line lies flat at the student's own page. The pages taught since are halfway between the line's colour and the track's, up to an upright mark where the presenter is.
  - While the phone reconnects, the line lies flat.
- **Waiting robot** (`WaitingBot.jsx`, `bot.css`): the loading indicator, with a character on it. A primary-container cookie changes between four M3 shapes on the M3 loading indicator's spring. While the phone connects it never rests, and the robot looks around with a ping on its antenna. Once connected, the ping becomes a heart and the robot waves, looks or hops every 5 s. Flat tones only: no outlines, no gradients.
- **Dock**: a floating toolbar with slide prev/next icon buttons. "Next" is disabled at the presenter's slide. An extended FAB, "กลับไปหน้าวิทยากร · n", appears only when rewound.
- **Wiring player**:
  - Stage: the board photo zooms 1.55× toward the pin, with the pan clamped to the photo edges. The wire draws on, and the pin pings. The step text enters from the right going on and from the left going back. When every step is ticked, the main button turns primary-container green.
  - Step card: "ขั้น n จาก N", a flat progress bar, the step text, an error-container warning, and a button group (tonal back + filled "เสร็จแล้ว · ขั้นต่อไป", which ticks the current step and advances).
  - Checklist: M3 list rows with checkboxes. The current row uses secondary-container.
- **Activity (hands-on page)**: what a student operates on a page. Code in `src/companion/activities/`, one file per part of the camp; `Activity.jsx` maps slide ids to them.
  - One `.act` panel, no cards inside it. The control and whatever reacts to it fit on one 360×640 screen, because nobody can scroll while holding a button.
  - Space is reserved, so nothing moves while a student uses it. The line under the picture (`.act-say`) always keeps two rows.
  - Shared controls in `kit.jsx`: `HoldButton` (pressed only while held), `Segmented` (its highlight, `PickThumb`, slides to the picked tile), `PartCard` (a real part on a light card in both themes), `ButtonWiring`.
  - Code that is running lights up and shows its values through `Snippet`'s `live` and `notes`. The values are never copied with the code.
  - Part drawings come from `src/CircuitArt.jsx`, which the deck uses too. Wrap them in `.cmp-bb`.
- **Fallback**: a card with a desktop icon ("ดูหน้านี้บนจอใหญ่ได้เลย"). The title is not repeated, since it is already in the app bar.

## Icons

Material Symbols Rounded, weight 500, from `@material-symbols/svg-500`. Icons are imported per file through `src/companion/icons.jsx` and inlined with `fill: currentColor`. No emoji or Unicode glyphs as icons.
