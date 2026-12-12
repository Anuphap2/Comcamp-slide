# แผนปรับปรุงหลักสูตรและสไลด์ ComCamp #25 (Modern IoT & Pitch-Ready Edition)

## Goal Description

ยกระดับหลักสูตรและสไลด์ชุด `06_Comcamp_Beginner_Lessons.html` จากเดิมที่เนื้อหาเบาและวนซ้ำแค่ `LED` ติด–ดับ ให้กลายเป็นหลักสูตร **ComCamp #25 (2570)** ที่ **ทันสมัย สนุก เห็นภาพการประยุกต์ใช้จริง และพร้อมต่อยอดสู่การ Pitching วันที่ 3** โดยยึดข้อจำกัดจากการสัมภาษณ์ครบทุกข้อ:

1. **อุปกรณ์จริงครบชุด:** ใช้ของจริงจากกล่อง **Arduino Upgraded Learning Kit** + **NodeMCU ESP8266** (ทุกคน/ทุกกลุ่ม)
2. **กฎเหล็กแหล่งจ่ายไฟเดียว (Single Power Source — USB Only):** **ไม่ทำวงจร 2 แหล่งจ่ายไฟ** ไม่ใช้ถ่าน 9V ผสม USB และงดโมดูลที่กินกระแสสูง/ต้องแยกไฟ (เช่น 28BYJ-48 Stepper Motor + ULN2003, 5V Relay โหลดหนัก, หรือเลี้ยง Servo 5V บน ESP8266 3.3V)
3. **จังหวะสอน 2 วันเต็ม + เตรียม Pitch วันที่ 3:** ช่วงเช้าวันที่ 1 วิทยากร **สาธิตสดบน Tinkercad** (ไม่เสียเวลาให้น้องล็อกอินต่อจำลองนาน) แล้วแจกบอร์ด Uno จริงตั้งแต่สายวันที่ 1 เพื่อให้น้องได้จับของจริงเยอะขึ้น
4. **ไม่เก่าแบบยุค 2016:** ยกระดับ ESP8266 จากหน้าเว็บขาวดำกด F5 เป็น **Mobile-First Live Web Dashboard สั่งงาน 2 ทาง** (ดึงค่าผ่าน JSON API `/api/status` อัตโนมัติ + กดคุม LED/Buzzer และปรับเกณฑ์ Threshold สดจากมือถือ) และสอน **AI-Assisted Prototyping เชิงวิศวกรรม** ช่วงบ่ายวันที่ 2 เพื่อแต่งผลงานไป Pitch วันที่ 3

---

## การคัดกรองอุปกรณ์จากกล่องจริง (Single USB Power Safe Audit)

| กลุ่มอุปกรณ์ | รายการในกล่อง + ESP8266 | บทบาทในหลักสูตรใหม่ | สถานะไฟ (USB เดียว) |
| :--- | :--- | :--- | :--- |
| **Core Boards** | Arduino Uno R3, NodeMCU ESP8266, MB-102 Breadboard, สาย Jumper/F-M | Day 1 ใช้ Uno R3 (5V) · Day 2 ย้ายขึ้น NodeMCU (3.3V) | ปลอดภัย 100% |
| **Core Outputs (ตัวว้าว)** | LED 15 ชิ้น (`+R 220Ω`), **Buzzer**, **RGB Module (PWM)**, **LCD 1602 with I2C** | ใช้ครบทุกตัวใน LAB 1–3 ทำให้งานมีทั้ง **แสง สี เสียง และหน้าจอจริง** | กินไฟรวม < 80 mA สบายบน USB |
| **Core Sensors** | Switches (5 ชิ้น), **LDR (3 ชิ้น + 10kΩ)**, **DHT11**, **Ball Switch** | ใช้สอน Digital, Analog, I2C/Data และ Hysteresis 2 เกณฑ์ | ปลอดภัยทั้ง Uno 5V และ ESP 3.3V |
| **Pitch Choice Sensors** | **Sound Sensor**, **Water Level**, **Flame Sensor**, **10K Potentiometer**, **Joystick**, **IR Remote** | ให้กลุ่มเลือก 1 ชิ้นไปประยุกต์เข้ากับโจทย์ Pitching วันที่ 3 | เช็กรุ่น/ไฟเลี้ยง `3V3` ก่อนเสียบ ESP |
| **Bonus / Optional** | **9G Servo** (เบา ๆ ไม่มีโหลด บน Uno USB 5V เท่านั้น), **RC522 RFID** | เก็บไว้เป็นภาคเสริมสำหรับกลุ่มไว (ไม่บังคับในแกนหลัก) | ห้ามต่อ Servo 5V เข้าขา `3V3` ของ ESP |
| **งดใช้ในค่ายนี้** | Stepper Motor + ULN2003, 1-Ch Relay, ถ่าน 9V, 74HC595, LED Matrix | งดเพื่อคุมกฎ **แหล่งจ่ายไฟเดียว** และกันสายยุ่งเกินเวลา 2 วัน | ตัดออกชัดเจน |

---

## เส้นเรื่องหลักสูตร 2 วัน (Story Arc)

```mermaid
flowchart LR
  A["เช้า Day 1<br>Tinkercad Demo<br>(วิทยากรสาธิต)"] --> B["สาย Day 1<br>LAB 1–2 Uno จริง<br>(Buzzer + LDR + RGB)"]
  B --> C["บ่าย Day 1<br>LAB 3–4 Uno จริง<br>(LCD I2C + Hysteresis)"]
  C --> D["เช้า Day 2<br>LAB 5–6 ESP8266<br>(JSON API + มือถือคุม 2 ทาง)"]
  D --> E["บ่าย Day 2<br>LAB 7 Sprint<br>(AI ช่วยแต่งต้นแบบ)"]
  E --> F["Day 3<br>Group Pitching<br>(โชว์สด + Offline Safe)"]
```

---

## ร่างเนื้อหาหลักสูตรฉบับเต็ม (Markdown Curriculum Draft)

> [!NOTE]
> เนื้อหาด้านล่างนี้คือโครงร่างฉบับเต็มที่จะบันทึกเป็นไฟล์ใหม่ `03_Docs_And_Guides/03_Comcamp25_Modern_Curriculum.md` และนำไปปรับเข้าสู่สไลด์ [06_Comcamp_Beginner_Lessons.html](file:///d:/เนื้อหา%20Comcamp/02_Slides/06_Comcamp_Beginner_Lessons.html) พร้อมอัปเดตโค้ด `.ino` ในโมดัลโค้ดเต็มเมื่อคุณอนุมัติแผนครับ

### ภาพรวมตารางสอน 2 วัน (7 LAB + 1 Live Demo + 1 OTA Bonus)

| ช่วงเวลา | โมดูล / LAB | แพลตฟอร์ม | อุปกรณ์ที่ใช้ | สิ่งที่น้องได้เรียนรู้และทำสำเร็จ |
| :--- | :--- | :--- | :--- | :--- |
| **Day 1 · 09.00–10.00** | **บทที่ 0–1 + Live Demo** | **Tinkercad (วิทยากรต่อให้ดู)** | Uno + ปุ่ม + LED + `R 220Ω` | ต้อนรับ ComCamp #25, ปัญหามุมอ่านหนังสือมืด, ไฟฟ้า `V/I/R` (ทำไมต้อง `220Ω`), Breadboard, `setup()/loop()`, `INPUT_PULLUP` |
| **Day 1 · 10.15–11.00** | **LAB 1: Reflex Buzzer Duel** | **Uno จริง (USB เดียว)** | ปุ่มกด + LED + `R 220Ω` + **Buzzer** | ลงบอร์ดจริงครั้งแรก! อ่านปุ่ม `D2`, สั่งไฟ `D8` + เสียง `tone()` ขา `D11`, จับเวลาตอบสนองด้วย `millis()` แข่งกันในกลุ่ม |
| **Day 1 · 11.00–12.00** | **LAB 2: Smart Mood Lamp** | **Uno จริง** | **LDR + R 10kΩ** + **RGB Module** | จาก 2 สถานะสู่ `0–1023` (`Voltage Divider`), อ่านกราฟ `Serial Plotter`, ผสมสีด้วย **PWM (`analogWrite` ขา 9,10,11)** — มืด=ไฟส้มอุ่น, สลัว=ฟ้า, สว่าง=ปิด |
| **Day 1 · 13.15–14.30** | **LAB 3: Smart Room Monitor** | **Uno จริง** | **DHT11** + **LCD 1602 I2C** + **Buzzer** | อ่านข้อมูลดิจิทัลพร้อมหน่วย (`°C / %RH`), ต่อจอ **LCD I2C แค่ 4 เส้น** (`A4/A5`), โชว์ค่าบนจอจริงแบบไม่ต้องพึ่งคอม + Buzzer เตือนเมื่อร้อนเกินเกณฑ์ |
| **Day 1 · 14.45–16.00** | **LAB 4: Anti-Flicker & Sensor Lab** | **Uno จริง** | LDR เดิม + **Ball Switch** (หรือ Sound/Water) | **วิศวกรรมระบบนิ่ง:** ทำไมเกณฑ์เดียวไฟกระพริบรัว → แก้ด้วย **Hysteresis 2 เกณฑ์** (`≤300 เปิด / ≥400 ปิด`) + ทดลองเซนเซอร์เสริมในกล่องเพื่อเลือกใช้ในโปรเจกต์ |
| **Day 2 · 08.45–10.00** | **LAB 5: Hello ESP8266 & JSON API** | **NodeMCU ESP8266 (USB 3.3V)** | **DHT11 (D5)** + **LDR (A0, 3V3)** + LED (D7) | ย้ายสมองติด Wi-Fi + **กฎเหล็ก `3.3V ONLY`**, ต่อ Hotspot ห้อง, เปิดเว็บเซิร์ฟเวอร์จ่าย **JSON API (`/api/status`)** ให้ดูค่าสดได้โดยไม่ต้องกด F5 |
| **Day 2 · 10.15–11.45** | **LAB 6: 2-Way Mobile Dashboard** | **NodeMCU ESP8266** | วงจร LAB 5 + **Buzzer (D2)** | **จุดพีคของค่าย:** เปิดหน้าเว็บมือถือสวย ๆ จาก IP บอร์ด → ดูค่าสดอัตโนมัติ + **กดปุ่มสั่งเปิด-ปิดไฟ/Buzzer + เลื่อนปรับเกณฑ์ Threshold สดจากมือถือ!** (+ โบนัสเดโม **OTA** อัปเดตไร้สาย 15 นาที) |
| **Day 2 · 13.15–16.30** | **LAB 7: Pitch Prototype Sprint + AI** | **ESP8266 หรือ Uno** | เลือกเซนเซอร์หลัก 1–2 ตัวจากกล่อง | ออกแบบสินค้าเพื่อ **Pitch วันที่ 3**, สอน **Engineering Prompting** ใช้ AI ช่วยแต่ง UI Dashboard & เงื่อนไข + ผ่านด่าน **Pre-Pitch Gate** (ไฟเดียวปลอดภัย + โชว์ 2 กรณี + ปิด Wi-Fi ยังทำงานได้) |

---

### รายละเอียดเนื้อหาและจุดว้าวแต่ละบท

#### วันที่ 1 เช้า (09.00–12.00): ปูพื้นฐานไวด้วย Demo แล้วจับบอร์ดจริงก่อนเที่ยง
- **หน้าต้อนรับ ComCamp #25** (สไตล์ `comcamp.csmju.com`) → เปิดโจทย์ **"สร้างอุปกรณ์อัจฉริยะที่คิดแทนคนได้"**
- **Live Tinkercad Demo (วิทยากรต่อสด 30–40 นาที):**
  - แทนที่จะให้น้องเสียเวลาสมัคร/ลากสาย Tinkercad ทีละคน วิทยากรเปิด Tinkercad ฉายจอใหญ่และถามให้น้องทายผลทีละขั้น:
    1. วงจรครบ vs ถอด `GND` + กฎของโอห์ม `V = I × R` (ทำไม LED ต้องคั่น `220 Ω`)
    2. แถบโลหะใต้ Breadboard (`a–e` vs `f–j` และรางไฟ `+`/`-`)
    3. `void setup()` vs `void loop()` และปริศนา `INPUT_PULLUP` (กดแล้วทำไมอ่าน `LOW`)
- **LAB 1 · Reflex Buzzer Duel (Uno จริง):**
  - ต่อสายน้อยแต่สนุกมาก: ปุ่ม `D2`, LED `D8` (`+220 Ω`), Buzzer `D11`
  - มีเสียงนับถอยหลัง/เสียงแจ้งเตือนตอนไฟติด จับเวลา `millis() - start` ขึ้น Serial Monitor ให้เพื่อนในกลุ่มแข่งกันว่าใครไวสุด!
  - *Challenge สำหรับกลุ่มไว:* เพิ่มกติกาจับฟาวล์ (กดก่อนไฟติด → Buzzer ร้องเสียงต่ำ + ขึ้น `FOUL!`)
- **LAB 2 · Smart Mood Lamp (LDR + RGB PWM):**
  - รู้จักสัญญาณ Analog `0–1023`, วงจรแบ่งแรงดัน `5V → LDR → A0 → 10kΩ → GND`, และดูคลื่นใน **Serial Plotter**
  - รู้จัก **PWM (`analogWrite` 0–255)** บนขา `~9, ~10, ~11` ของ **RGB Module**
  - ประยุกต์จริง: มือบัง (มืด) → โคมไฟเปิดแสงวอร์มไวท์/ส้มอุ่น, แสงปกติ → สีฟ้าอ่อน, ใต้โคม (สว่างมาก) → ปิดไฟประหยัดพลังงาน!

#### วันที่ 1 บ่าย (13.15–16.00): จากบอร์ดทดลอง สู่เครื่องมือที่ใช้งานจริงได้
- **LAB 3 · Smart Room Monitor (DHT11 + LCD 1602 I2C + Buzzer):**
  - จังหวะที่น้องรู้สึกว่า *"นี่คืออุปกรณ์จริง ไม่ใช่แค่ไฟกระพริบ!"* เพราะมี **หน้าจอ LCD 1602 I2C** (ต่อแค่ 4 เส้น: `VCC, GND, SDA→A4, SCL→A5` ใช้ไฟจากราง `5V` บน Breadboard เดียวกัน)
  - แสดงบรรทัด 1: `T:29.0C  H:61%` / บรรทัด 2: `STATUS: OK` หรือ `HOT ALERT!` พร้อมเสียงเตือน Buzzer เมื่อเกินเกณฑ์ (ทดสอบ 2 ด้านด้วยการตั้งเกณฑ์ต่ำกว่าและสูงกว่าอุณหภูมิห้อง)
- **LAB 4 · Anti-Flicker Engineering (Hysteresis 2 เกณฑ์) + Sensor Exploration:**
  - ปูปัญหาจริง: เมื่อค่าแสงหรืออุณหภูมิแกว่งตรงขอบเกณฑ์ (`296 ↔ 305`) ไฟและเสียงจะติดดับรัวจนรำคาญ
  - แก้ด้วย **Hysteresis 2 เกณฑ์** (`DARK_ON <= 300`, `BRIGHT_OFF >= 400`, ช่วง `301–399` คงสถานะเดิม) พร้อมตารางพิสูจน์ว่าค่า `340` เท่ากันให้ผลลัพธ์ต่างกันได้ขึ้นกับสถานะก่อนหน้า
  - ปิดท้ายวันแรก 20 นาที: เปิดโอกาสให้กลุ่มลองเสียบเซนเซอร์อีก 1 ตัวในกล่อง (`Ball Switch` / `Sound Sensor` / `Water Level` / `Potentiometer`) ดูค่าใน Serial เพื่อเริ่มคิดไอเดีย Pitching

#### วันที่ 2 เช้า (08.45–12.00): ยกระดับเป็น Modern IoT 2026/2027 (ESP8266 + JSON Web Dashboard)
- **บทที่ 5 · ย้ายบ้านจาก Uno (5V) สู่ NodeMCU ESP8266 (3.3V Only!):**
  - เน้นย้ำกฎเหล็ก: **แหล่งจ่ายไฟเดียวจากสาย USB**, ใช้ขา **`3V3` เท่านั้น**, ชื่อขาใส่ตัว `D` นำหน้า (`D5=DHT11`, `D7=LED`, `D2=Buzzer`, `A0=LDR ผ่าน 3V3`), ถอด USB ก่อนย้ายสายทุกครั้งและให้ TA เช็กก่อนเสียบ
- **LAB 5 · Live JSON API Station:**
  - เชื่อม Wi-Fi ห้อง (`WIFI_STA`), ดูค่าจริง + เลข IP ใน Serial `115200`
  - รู้จักแนวคิดระบบเว็บสมัยใหม่: บอร์ดเสิร์ฟข้อมูลเป็น **JSON** ที่ `/api/status` เช่น `{"temp":29.0,"hum":61,"light":520,"led":false,"mode":"auto","threshold":400}` — น้องลองเปิด URL นี้ในเบราว์เซอร์แล้วเห็นโครงสร้างข้อมูลจริง!
- **LAB 6 · 2-Way Mobile Web Dashboard (จุดพีคก่อน Pitch):**
  - เปิด `http://<IP>` บนมือถือเพื่อน → เจอหน้าเว็บ Dashboard สีเข้มสะอาดตา (Mobile-First, อัปเดตตัวเลขเองทุก 1.5 วิด้วย `fetch('/api/status')` ไม่ต้องกด F5!)
  - **สั่งงานย้อนกลับได้จริง 3 อย่าง** ผ่าน `/api/control`:
    1. ปุ่มสลับโหมด `AUTO / MANUAL`
    2. ปุ่มกด **เปิด–ปิด LED** และปุ่ม **ส่งเสียง Buzzer เรียก** จากหน้าจอมือถือ
    3. **Slider ปรับเกณฑ์ Threshold สด ๆ จากมือถือ** (เช่น เลื่อนเกณฑ์ความมืดหรืออุณหภูมิบนมือถือ แล้วเอามือบัง LDR ดูไฟตอบสนองตามเกณฑ์ใหม่ทันที!)
  - **โบนัสเดโม OTA (15 นาที):** วิทยากรสาธิตส่งอัปเดต `v1 → v2` ไร้สายผ่าน Wi-Fi

#### วันที่ 2 บ่าย (13.15–16.30): Pitch Prototype Sprint + AI-Assisted Engineering
- **โจทย์ต้นแบบ 4 แนวทางหลัก (หรือคิดเองจากของในกล่องภายใต้กฎ USB เดียว):**
  1. **Smart Study Desk** — `ESP8266 + LDR + LED/Buzzer` (ปรับเกณฑ์แสงจากมือถือ + ระบบกันไฟกระพริบ Hysteresis)
  2. **Smart Dorm / Classroom Guard** — `ESP8266 + DHT11 + Buzzer` (เฝ้าดูร้อน/ชื้นบนมือถือ + กดสั่งเสียงเตือนระยะไกล)
  3. **Smart Plant / Flood Watch** — `ESP8266 + Water Level (3V3) + LED/Buzzer` (แจ้งเตือนระดับน้ำ/ดินแห้งขึ้น Dashboard มือถือ)
  4. **Smart Anti-Theft / Library Noise Monitor** — `ESP8266 + Ball Switch หรือ Sound Sensor (3V3) + Buzzer` (ตรวจจับการขยับ/เสียงดังแจ้งเตือนทันที)
  *(หมายเหตุ: กลุ่มที่อยากโชว์หน้าจอ `LCD 1602 I2C` หรือ `RGB LED` บน Uno เป็น Standalone Smart Product ที่ไม่ต้องพึ่ง Wi-Fi ก็สามารถเลือกได้เช่นกัน)*
- **AI Prompting อย่างมีหลักวิศวกรรม (15 นาทีก่อนลงมือ):**
  - สอนสูตร Prompt 4 ส่วนให้ AI ช่วยเขียน/แต่งโค้ดได้จริงโดยไม่พังวงจร:
    1. **Hardware & Pin Map:** ระบุบอร์ดและขาที่ใช้ให้เป๊ะ (เช่น `NodeMCU ESP8266, DHT11=D5, LDR=A0 via 3V3, LED=D7, Buzzer=D2`)
    2. **Safety Constraint:** ระบุว่าใช้แหล่งจ่ายไฟ USB เดียว (`3.3V only`) และห้ามใช้ `delay()` นานเกินไปจนเว็บค้าง
    3. **Behavior & Hysteresis:** ระบุเกณฑ์เปิด/ปิด และหน้าตา Dashboard ที่อยากให้ AI ปรับสี/ชื่อแบรนด์ทีม
    4. **Verify Rule:** โค้ดที่ได้จาก AI ต้องผ่านการทดสอบจริงครบ 2 กรณี (เข้าเงื่อนไข / ไม่เข้าเงื่อนไข)
- **ด่านตรวจ Pre-Pitch Gate (16.00–16.30):**
  - ตรวจความปลอดภัยสายไฟ (Single USB Power)
  - ตรวจการโชว์หน้าจอมือถือ + การสั่งงานจริง
  - **Offline Fallback Rule:** ปิด Wi-Fi แล้วบอร์ดยังต้องอ่านค่าและเตือนผ่าน LED/Buzzer (หรือ LCD) ได้ เพื่อกันพลาดบนเวที Pitching วันที่ 3!

---

## User Review Required

> [!IMPORTANT]
> ก่อนลงมือสร้างไฟล์จริง รบกวนคุณช่วยยืนยัน 3 จุดนี้ในแผนด้านบนครับ:
> 1. **ชุด 7 LAB นี้กำลังดีหรือยัง?** (LAB 1 Reflex Buzzer → LAB 2 LDR+RGB PWM → LAB 3 DHT11+LCD I2C → LAB 4 Hysteresis+Sensor Lab → LAB 5 ESP8266 JSON API → LAB 6 2-Way Mobile Dashboard → LAB 7 Pitch Sprint + AI)
> 2. **LCD 1602 I2C & RGB Module ในกล่องจริง:** ยืนยันใช่ไหมครับว่าในกล่องมีสาย Female-to-Male (10 เส้นตามรูปหน้ากล่อง) และโมดูล RGB เป็นแบบมีขา `R, G, B, -` พร้อมใช้เลย (ในโค้ดจะใส่ตัวแปรสลับ Common Cathode/Anode เผื่อไว้ให้เหมือน `ep03`)
> 3. **ขอบเขตไฟล์ที่จะให้ผมสร้าง/แก้ไขหลังอนุมัติแผน:** อยากให้ผมทำครบทั้ง 2 อย่างเลยไหมครับ:
>    - สร้างเอกสารหลักสูตร `.md` ใหม่ใน `03_Docs_And_Guides/`
>    - อัปเกรดสไลด์ [06_Comcamp_Beginner_Lessons.html](file:///d:/เนื้อหา%20Comcamp/02_Slides/06_Comcamp_Beginner_Lessons.html) ให้ตรงตามหลักสูตรใหม่ทั้ง 7 LAB (พร้อมผังต่อสาย SVG, เดโมโต้ตอบสด, และโค้ด `.ino` ฉบับสมบูรณ์ในหน้าต่างดูโค้ดเต็มทุก LAB!)

---

## Proposed Changes

เมื่อคุณอนุมัติแผน ผมจะดำเนินการตามลำดับดังนี้:

### Curriculum Document (Markdown)
#### [NEW] [03_Comcamp25_Modern_Curriculum.md](file:///d:/เนื้อหา%20Comcamp/03_Docs_And_Guides/03_Comcamp25_Modern_Curriculum.md)
- สร้างเอกสารหลักสูตรฉบับเต็ม (เนื้อหาทฤษฎี, ตารางเวลา 2 วัน, รายการต่อสายครบ 7 LAB ภายใต้กฎ Single USB Power, สูตร AI Prompting, และเกณฑ์ Pre-Pitch Gate สำหรับวันที่ 3)

---

### Interactive Teaching Slides & Full `.ino` Solutions
#### [MODIFY] [06_Comcamp_Beginner_Lessons.html](file:///d:/เนื้อหา%20Comcamp/02_Slides/06_Comcamp_Beginner_Lessons.html)
- คงหน้าต้อนรับ **ComCamp #25** (สไตล์ `comcamp.csmju.com`) และดีไซน์ Maker Workbench Blueprint ไว้เป็นแกนหลัก
- ปรับลำดับสไลด์ให้ตรงกับหลักสูตรใหม่ 7 LAB (~42–45 หน้า กระชับ ไม่ยัดเยียด):
  - เช้า Day 1: ปรับส่วน Tinkercad เป็น **Instructor Live Demo** ชัดเจน + เพิ่มหน้า `V = I × R` (`220 Ω`)
  - **LAB 1:** อัปเกรดเป็น **Reflex Buzzer Duel** (เพิ่มผัง Buzzer ขา `D11` + โค้ดเต็ม `Lab01_Reflex_Buzzer.ino`)
  - **LAB 2:** อัปเกรดเป็น **Smart Mood Lamp (LDR + RGB PWM)** พร้อมเดโมโต้ตอบ **สไลเดอร์แสงเปลี่ยนสี RGB สดบนสไลด์** + ผังต่อสายและโค้ดเต็ม `Lab02_Smart_Mood_Lamp.ino`
  - **LAB 3:** อัปเกรดเป็น **Smart Room Monitor (DHT11 + LCD 1602 I2C + Buzzer)** พร้อม **ตัวจำลองหน้าจอ LCD 1602 สดบนสไลด์** + ผังต่อสาย I2C 4 เส้น (`A4/A5`) และโค้ดเต็ม `Lab03_LCD_Room_Monitor.ino`
  - **LAB 4:** คงเดโมโต้ตอบ **Hysteresis 2 เกณฑ์** ที่โดดเด่น + เพิ่มหน้าสำรวจเซนเซอร์ในกล่อง (`Ball Switch / Sound / Water / Potentiometer`)
  - **LAB 5 & LAB 6:** ยกระดับเป็น **ESP8266 JSON API + 2-Way Mobile Web Dashboard** พร้อม **ตัวจำลองหน้าจอมือถือ Dashboard โต้ตอบได้จริงบนสไลด์** (กดปุ่ม Auto/Manual, เปิด-ปิดไฟ/Buzzer, เลื่อน Slider ปรับ Threshold แล้วเห็นผลบนบอร์ดจำลองทันที!) + โค้ดเต็ม `Lab05_ESP8266_JSON_API.ino` และ `Lab06_ESP8266_2Way_Dashboard.ino`
  - **LAB 7:** เพิ่มสไลด์ **AI-Assisted Prototyping & Pre-Pitch Gate** เตรียมตัวสู่การ Pitching วันที่ 3

---

## Verification Plan

### Automated Tests
- ตรวจสอบโครงสร้าง HTML, ไวยากรณ์ JavaScript (`node --check`), และความครบถ้วนของโค้ด `.ino` ใน `#ino-store`
- รัน Playwright Headless Chromium ที่ความละเอียด `1280×720` (16:9) ครบทุกสไลด์:
  - ยืนยัน `0` console error / page error
  - ยืนยัน `0` layout overflow (`scrollHeight <= clientHeight`) ทุกหน้า
  - ทดสอบคลิกเดโมโต้ตอบทุกตัว (Welcome CTA, Cover Lamp, RGB Mood Slider, LCD Room Monitor, Hysteresis Stepper, Mobile 2-Way Dashboard, OTA Demo, Code Modals, Slide Map)

### Manual Verification
- เปิดตรวจสอบภาพแคปหน้าจอสไลด์สำคัญทุกหน้าด้วยสายตา (ความคมชัด การจัดวาง สีสัน และภาษาไทยที่เป็นธรรมชาติ)
- ตรวจสอบตารางขาต่อสายและกฎ **Single USB Power (`5V` Uno / `3.3V` ESP8266)** ทุกผังวงจรให้ปลอดภัย 100% ก่อนส่งมอบ
