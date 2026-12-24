# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Primary: about 50 high-school campers at ComCamp #25 (Computer Science, Maejo University), a 3-day Arduino & IoT camp. Beginners in electronics and code.
- Situation: seated at lab tables during the lesson, on their own phones (any brand, any browser, often on mobile data), often holding the phone in one hand while plugging jumper wires into a breadboard with the other.
- Secondary: the presenter and TAs, who run the projector deck and want to see that the audience is following.

## Product Purpose
A two-screen slide system. The projector deck (`index.html`) teaches; the phone companion (`companion.html`, reached by scanning a QR on the projector) follows the presenter's current slide live and shows what the projector cannot: step-by-step wiring with the exact board pin highlighted, deeper explanation, and later 3D boards. Success: a camper wires a circuit correctly on the first try without waiting for a TA, and never loses their place in the lesson.

## Positioning
The phone does not mirror the slide. It is the hands-on layer of the same moment: when the projector says "wire the RFID reader", the phone shows which wire goes into which pin, one wire at a time, with safety rules called out (RC522 3.3V only, never VIN on ESP8266 sensors).

## Operating Context
- The presenter opens the deck with `?live=KEY`; slide changes publish to Firebase Realtime Database; phones subscribe over EventSource.
- Phones may rewind to earlier slides but never go past the presenter's slide (quiz answers stay hidden).
- Two boards across the course: Arduino Uno R3 (day 1) and NodeMCU ESP8266 LoLin V3 (day 2). Single USB power only.
- Live audience counts are reported via per-phone heartbeats (`clients/{cid}` with slide index and time).

## Capabilities and Constraints
- Thai-language UI throughout; technical tokens (pin names, `INPUT_PULLUP`, `3V3`) stay in Latin script.
- Static hosting on GitHub Pages; no backend except Firebase RTDB (REST + SSE, no SDK).
- The companion bundle must stay light (currently ~415 KB JS, 129 KB gzipped) and must not import deck code. Drawings and demos that both sides use live in their own files, such as `src/CircuitArt.jsx` and `src/RuleDemo.jsx`.
- Wiring content is keyed by slide id in `src/companion/content/`; pin coordinates live in `src/companion/boards.js`; optimized 3D models with `PIN_*` anchors exist (`ArduinoR3_web.glb`, `esp8266_web.glb`).
- Wake lock keeps the screen on; reconnects with backoff when the network drops.

## Brand Commitments
- Name: ComCamp #25 · Arduino & IoT · CS MJU.
- The phone companion follows Material Design 3 Expressive (user decision), seeded from the deck's ComCamp green, with Roboto Flex + Noto Sans Thai, light and dark themes following the phone's setting.

## Evidence on Hand
- Wiring guides for 6 slides (`bell-wires`, `rfid-wires`, `curtain-wires`, `security-wires`, `room-power`, `room-wiring`) derived from the course `.ino` sketches.
- Board photos `images/uno.webp`, `images/esp.webp`; 3D models in `E:\Blender_save\*_web.glb`.
- No testimonials, metrics, or usage data exist yet; do not invent any.

## Product Principles
1. The task beats the tour: the current wire and its pin are always the largest thing on screen.
2. Never lose the camper: live position, connection state, and the way back to the presenter are always visible.
3. Safety is loud: power and voltage rules interrupt; nothing else does.
4. One hand, glanceable: every action reachable by a thumb, readable at arm's length on a lab table.

## Accessibility & Inclusion
- Readable at arm's length on small phones; large touch targets (at least 48 dp).
- Respect `prefers-reduced-motion`; wire colours are never the only signal (pin name and text always accompany colour).
