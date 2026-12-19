# Smart Home Engineer · คู่มือพี่ค่าย (ComCamp #25 · ม.ปลาย)

แตก ZIP แล้วเปิด `build/index.html` ใน Chrome หรือ Edge กด `F` เต็มจอ ลูกศรเปลี่ยนหน้า `G` เลือกบท `S` ดูบทพูด `P` แยกจอวิทยากร `C` ดู/ดาวน์โหลดโค้ด `.ino` ในหน้าที่มีไฟล์ (กดปุ่ม `เปิดชุดเต็มพร้อมบทเสริม` หรือเติม `?all=1` หากต้องการดูสไลด์สำรองรุ่นเดิม)

## กติกาสีสไลด์ (ดูสีก็รู้ทันทีว่าต้องทำอะไร!)

- **พื้นขาว / เทาอ่อน (`#FFFFFF` / `#F4F4F6`)** → ฟังคอนเซปต์ & ดูผังต่อสาย
- **พื้นน้ำเงิน (`#1A4BB3` → `#102E70`)** → **Quiz!** ชวนน้องยกมือโหวตหรือทายกับเพื่อน
- **พื้นดำ (`#0B0F19` + เขียว `#22D31E`)** → **LAB!** ถึงเวลาหยิบอุปกรณ์จริงลงมือทำ / อัปโหลดโค้ด

## เตรียมล่วงหน้า (50 คน / 10 ทีม หรือ 10–15 คู่ · ไม่ต้องบัดกรีจอ I2C!)

- **บัดกรีเตรียมก่อนเปิดค่ายเฉพาะ `RC522 RFID` (7–8 ขา/ชุด + ชุดสำรองอย่างน้อย 2 ชุด!)**
  - ส่วน **`LCD 1602 I2C` ไม่ต้องบัดกรี** — ใช้ทำ **LAB 1 บน Tinkercad Circuits** (เตรียม **Tinkercad Classroom + Class Join Link** เข้าด้วยชื่อเล่น ไม่ต้องสมัครอีเมล! เช็ก `PCF8574` address มักเป็น `0x20` และลอง Simulate ล่วงหน้า 1 รอบ)
  - ในโค้ด **`SmartDoorRFID.ino`, `SmartCurtain.ino`, `SmartSecurity.ino`** ตั้ง **`#define USE_LCD 0`** เป็นค่าเริ่มต้น → **รันบน Uno จริงได้ 100% ด้วย `Serial Monitor/Plotter + LED เขียว D5 / แดง A2 + Buzzer D8`** (หากทีมใดบัดกรีจอจริงแล้ว แค่เปลี่ยนเป็น `1`)
- คอม + มือถือ + **Arduino Uno R3** + **NodeMCU 1.0 (ESP8266)** พร้อมสาย USB ที่ส่งข้อมูลได้ (ใช้ทีละบอร์ด ถอด USB ก่อนย้ายสายเสมอ ไม่ใช้ถ่าน 9V)
- **อุปกรณ์จากกล่อง Arduino Upgraded Learning Kit:** `RC522 RFID` (+ การ์ดขาว & พวงกุญแจ), `9G Servo`, `DHT11`, `LDR + R 10 kΩ`, `RGB Module`, `Buzzer`, `ปุ่มกด 4 ขา 2 ตัว`, `LED + R 220 Ω`, `Flame Sensor`, `Sound Sensor`, `Water Level Sensor`, `4×4 Keypad` (โบนัสกลุ่มประตูหน้าบ้าน)
- **ไลบรารี Arduino IDE ที่ต้องติดตั้งล่วงหน้า:**
  - `MFRC522` (by GithubCommunity)
  - `Servo` (built-in)
  - `DHT sensor library` (by Adafruit) + `Adafruit Unified Sensor`
  - `Keypad` (by Mark Stanley, Alexander Brevig) — สำหรับทีมโบนัส
  - `LiquidCrystal I2C` (by Frank de Brabander) — เฉพาะกรณีเปลี่ยน `USE_LCD` เป็น `1`
  - `esp8266` board package `3.1.2`
- **จุดตรวจความปลอดภัย 4 จุดก่อนวันค่าย:**
  1. **`RC522 RFID` ต้องใช้ไฟ `3.3V` เท่านั้น** (ห้ามเสียบ `5V`!)
  2. **`9G Servo` ใช้ไฟ `5V` แบบไม่มีโหลดหนัก** และในโค้ดใช้ `servo.detach()` หลังหมุนถึงมุมเพื่อกันร้อน/สั่น
  3. **แยกตัวต้านทาน `10 kΩ`** (คู่ LDR) ออกจาก `220/330 Ω` (คู่ LED) ให้ชัดเจน
  4. **เช็ก Buzzer ว่าเป็น Passive หรือ Active** — ในโค้ด `SmartDisplay`, `SmartDoorRFID`, `SmartSecurity` มีตัวแปร `BUZZER_PASSIVE` ให้สลับได้ทันที

## รับมือเน็ตมหาวิทยาลัย (University Wi-Fi Trap)

- ESP8266 **ไม่รองรับ** Wi-Fi มหาวิทยาลัยที่เป็น `eduroam` / หน้า login (captive portal) / client isolation
- **แก้ปัญหาด้วย Dual-Mode Wi-Fi Fallback** ใน `SmartHome_Starter.ino` และ `SmartRoom.ino`:
  - ค่าเริ่มต้น `USE_LAB_WIFI 0` → บอร์ดเปิด **SoftAP (`Room_Name` / `http://192.168.4.1`)** ทำงานได้ 100% แม้ไม่มีอินเทอร์เน็ต
  - หากพี่ TA เปิด **Hotspot/Router กลาง 2.4GHz WPA2** (เช่น `SmartHome_25`) ให้ตั้ง `USE_LAB_WIFI 1` — บอร์ดจะลองต่อ 8 วินาที หากไม่สำเร็จจะ **ตกกลับมาเป็น AP อัตโนมัติ** ไม่มีโต๊ะไหนค้าง!

---

## วันแรก · Arduino Uno R3 (ฮาร์ดแวร์จับต้องได้ + Challenge TODO ม.ปลาย)

| ช่วง | LAB & ไฟล์ `.ino` | สายสำคัญบน Uno R3 (ไม่ชนกัน!) | ไฮไลต์ & TODO |
| :--- | :--- | :--- | :--- |
| **10.00–10.50** | **LAB 1 · Smart Display** · `SmartDisplay.ino` | `LCD I2C` (`A4/A5`, `5V`) · `D2` กริ่ง · `D3` DND · `D8` Buzzer · `D5` เขียว · `A2` แดง | ขึ้นชื่อห้องบนจอ LCD จริงใน 15 นาที + DND + TODO กดค้าง 2 วิรีเซ็ต/เมโลดี้ 3 โน้ต |
| **11.00–12.00** | **LAB 2 · Smart Door RFID** · `SmartDoorRFID.ino` | **`RC522` (`3.3V!`, `D9–D13`)** · **`9G Servo` (`D6`, `5V`)** + จอ/ปุ่มเดิม | อ่าน UID บัตรจริง → `ALLOW_UIDS[]` → ปลดล็อก Servo 90° + **ผิด 3 ครั้ง Lockout 10 วิ!** |
| **13.15–14.30** | **LAB 3 · Climate & Auto-Curtain** · `SmartCurtain.ino` | เพิ่ม `DHT11` (`D4`) + `LDR + 10kΩ` (`A0`) + `Servo` (`D6`) เดิม | จอ LCD 2 หน้าแสดง T/H/L + **Hysteresis คุมม่านไม่กระตุก** (`<360` ปิด / `>460` เปิด) |
| **14.45–15.45** | **LAB 4 · Security Sensor Lab** · `SmartSecurity.ino` | เลือก 1: `Flame` / `Sound` / `Water` ต่อ `AO/S → A1` | วัดค่าจริงใน Serial Plotter → **Noise Filter (`REQUIRED_HITS`)** + **Alarm Latch (`D3`)** |

## วันที่สองเช้า · NodeMCU ESP8266 (`3.3V ONLY` — เขียนจริง + IF-THEN + OTA)

- ขาปลอดภัยบน NodeMCU: `RGB → D1/D2/D5`, `DHT11 → D6`, `Button → D7`, `LDR+10kΩ → A0` (**ไฟ `3V3` เท่านั้น ห้าม `VIN`/`VU`/`5V`**)
- **09.24 LAB 5A (`SmartHome_Starter.ino`):** สร้าง **JSON REST API** (`/api/status`, `/api/control`) + ทดสอบ Dual-Mode Wi-Fi Fallback
- **10.42 LAB 5B (`SmartRoom.ino`):** เว็บมือถือ 6 โหมด + **IF-THEN Rule Builder** แก้ไขสดบนมือถือ (ทำงานบนบอร์ดแม้ปิด Wi-Fi พร้อม Hysteresis `±0.8°C / ±25`)
- **11.00 LAB 5C (OTA ภาคบังคับทุกโต๊ะ):** แก้ `FW_VER = "v2"` → `Sketch → Export Compiled Binary` → อัปโหลดไร้สายผ่าน `http://<IP>/update` (`admin` + รหัส Wi-Fi จาก Serial)

## วันที่สองบ่าย · Free Idea Hackathon (50 คน = 10 ทีม × 5) & วันที่สาม Shark Tank

เปิดพิมพ์ชุดเอกสารพร้อมใช้ได้ที่ **`SharkTank_Kit.html`** (สั่งพิมพ์ A4 ได้เลย: ใบจอง Idea Wall & TA Scope Check, ใบตราประทับ QC 3 ด่าน, แบงก์จำลองกรรมการ `1,000฿`, และตารางบันทึกดีล!)

- **TA Scaling สำหรับ 50 คน:** ใช้พี่ TA อย่างน้อย **5 คน** (ดูแล 1 คนต่อ 2 ทีม) + บอร์ดสำรอง Uno/ESP8266 อย่างละ 2–3 ชุด + กระดาษลัง/ฟิวเจอร์บอร์ด/เทปกาวสำหรับทำโมเดลสินค้าจิ๋ว
- **13.15–13.30 · Idea Wall (Free Idea ไม่จำกัดความคิด + กันซ้ำ!):**
  - โจทย์เปิดกว้าง: *"สร้าง Smart Home Gadget อะไรก็ได้ (Uno + ESP8266) ที่แก้ปัญหาจริงในชีวิตประจำวัน"*
  - ทีมเขียนบนกระดานกลาง 3 ช่อง: `ชื่อสินค้า | แก้ปัญหาใคร | กลไกหลัก` — มาก่อนจองก่อน หากซ้ำเป๊ะให้บิดมุม (เปลี่ยนผู้ใช้หรือกลไก)
- **13.30–13.45 · แบ่งทีม “1 บ้าน 2 สมอง” + TA Scope Check (2 นาที/ทีม):**
  - **2 คน (Squad Uno):** กลไกกายภาพ/จอแสดงผล (ต่อยอด LAB 1–4 หรือโบนัส `SmartHome_KeypadBonus.ino`)
  - **2 คน (Squad ESP8266):** Rebrand หน้าเว็บ `SmartRoom.ino` + ตั้งกฎ `IF-THEN` เฉพาะสินค้าของทีม
  - **1 คน (Product & QA):** คุมปัญหาลูกค้า โมเดลกระดาษ เช็ก QC 3 ตรา และนำ Pitch บนเวที *(ไม่ต่อสายข้าม Uno กับ ESP8266!)*
- **15.10 · Hard Stop (Feature Freeze) + ตรวจ QC 3 ตราประทับ ("มอก. ComCamp"):**
  1. ปลอดภัย (`RC522=3.3V`, `ESP8266=3V3`, ไม่มีลัดวงจร)
  2. ทั้ง Uno และ ESP8266 ทำงานจริง
  3. ทดสอบ 2 เคสผ่านสด (ปกติ + แกล้ง/ปิด Wi-Fi) + **ถ่ายคลิปสำรอง 30 วิ**
- **15.40–16.30 · เตรียม Sales Pitch 2 นาที** (ซ้อมจับเวลา 16.10)
- **วันที่ 3 · ComCamp Shark Tank (10 ทีม × 4 นาที = ~45 นาที):**
  - **กรรมการเป็นผู้ซื้อเท่านั้น** (งบคนละ `10,000฿` = ใบละ `1,000฿` × 10 ใบ · ซื้อทีมเดียวไม่เกิน `4,000฿` · ต้องซื้ออย่างน้อย 3 ทีม!)
  - จังหวะ: `Pitch + โชว์ของจริง (2 นาที)` → `กรรมการซัก/ลองกด (1.5 นาที)` → `วางแบงก์ปิดดีลสด (30 วิ)`
  - 4 รางวัล: **Best Seller** (ยอดขายรวมสูงสุด) · **Best Pitch & Deal** · **Zero-Defect Warranty** · **Most Creative Product**
