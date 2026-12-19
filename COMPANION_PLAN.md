# Companion มือถือ (สแกน QR → ดูคำอธิบายบนมือถือ ซิงก์ตามสไลด์)

ขอบเขตรอบนี้: เฟส 0–2 · 2D ทีละขั้น (3D เฟสถัดไป) · มือถือย้อนดูได้ แต่ห้ามดูล่วงหน้าเกินหน้าวิทยากร

## Shared contract (ทุก worker ต้องยึดตามนี้)

### Firebase Realtime Database (REST + SSE, ไม่ใช้ Firebase SDK)
- Config: `src/live/firebase-config.js` → `export const databaseURL = 'https://<db>.firebasedatabase.app';` (ไม่มี apiKey, ไม่มี auth)
- Path:
  - `/sessions/{sid}/k` — presenter key (อ่านไม่ได้; rules เทียบกับ `/presenterKey` ที่ตั้งด้วย admin)
  - `/sessions/{sid}/deck` — `[{ id, title }]` ลำดับสไลด์ทั้งเด็ค (เขียนตอนเปิด Live)
  - `/sessions/{sid}/state` — `{ slideId, index, total, title, kicker, ts }`
- Presenter เขียน: ทุกครั้งเป็น `PATCH /sessions/{sid}.json` โดย `k = KEY + ':' + Date.now()` (ต้องเปลี่ยนทุกครั้ง ไม่งั้น rules ปฏิเสธ — กันคนแอบเขียน `/state` ตรง ๆ)
  - ตอนเปิด Live: `{ k, deck, state }` · ตอนเปลี่ยนสไลด์: `{ k, state }`
- มือถืออ่าน: `new EventSource(databaseURL + '/sessions/' + sid + '/state.json')` และ `.../deck.json`
  - event `put`/`patch`: `JSON.parse(e.data)` → `{ path, data }`; `path === '/'` คือค่าทั้งก้อน, ไม่งั้น merge ที่ sub-path
  - `keep-alive` ไม่ต้องทำอะไร; `cancel`/error → reconnect แบบ backoff
- Rules (`database.rules.json`):
  ```json
  { "rules": {
      "presenterKey": { ".read": false, ".write": false },
      "sessions": { "$sid": {
        ".write": "newData.exists() && newData.child('k').isString() && newData.child('k').val().beginsWith(root.child('presenterKey').val() + ':') && newData.child('k').val() !== data.child('k').val()",
        "state": { ".read": true },
        "deck": { ".read": true }
  } } } }
  ```

### URL
- Presenter: `index.html?live=KEY` → เก็บ KEY ใน `localStorage['live.key']` แล้วลบออกจาก URL (`history.replaceState`)
- Room id `sid`: สุ่ม 6 ตัว `[a-z0-9]` เก็บใน `localStorage['live.sid']`
- มือถือ: `companion.html#s={sid}` (resolve relative กับ URL ของเด็ค)

### Companion content registry
- `src/companion/content/index.js` → `export const content = { [slideId]: Item }`
- `Item` แบบ wiring:
  ```js
  { type: 'wiring', board: 'uno' | 'esp', title, intro,
    steps: [{ text, from, to, color, pin, warn? }],   // pin = key ใน boards.js
    outro? }
  ```
- `src/companion/WiringPlayer.jsx` → `export function WiringPlayer({ item })`
- slideId ที่ไม่มีใน `content` → หน้า fallback (title/kicker จาก state)

## เจ้าของไฟล์ (ห้ามแก้ไฟล์ของคนอื่น)
| Worker | ไฟล์ |
|---|---|
| W1 Presenter/Sync | `src/live/*`, `src/deck.js`, `src/Controls.jsx`, `src/styles/controls.css`, `package.json`/`package-lock.json` (เพิ่ม `qrcode-generator`) |
| W2 Companion shell | `scripts/build.js`, `src/companion/main.jsx`, `src/companion/App.jsx`, `src/companion/Fallback.jsx`, `src/companion/companion.css` |
| W3 Wiring content | `src/companion/boards.js`, `src/companion/WiringPlayer.jsx`, `src/companion/wiring.css`, `src/companion/content/*` |
| Leader | `firebase.json`, `database.rules.json`, `.firebaserc`, `src/live/firebase-config.js` (ค่าจริง) |

## สถานะ
- [x] W1 Presenter publish + QR + Live toggle
- [x] W2 Companion shell + build entry + follow/rewind
- [x] W3 Wiring 2D step player + 6 หน้า: bell-wires, rfid-wires, curtain-wires, security-wires, room-power, room-wiring
- [x] Leader: Firebase project `comcamp25-live-4772` + RTDB asia-southeast1 + rules (ทดสอบแล้ว) + presenterKey
- [x] Join: `npm run build` + ทดสอบ 2 เบราว์เซอร์ (deck + มือถือจำลอง)
- [ ] ทดสอบมือถือจริง (iOS Safari / Android Chrome) หลัง deploy ขึ้น GitHub Pages
- [x] เฟสถัดไป: 3D (model-viewer) สำหรับ Uno / NodeMCU — สวิตช์ 2D | 3D บน 6 หน้าต่อสาย (เด็ค) และใน WiringPlayer (มือถือ, กล้องบินไปขาของแต่ละขั้น)
