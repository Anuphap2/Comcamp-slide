# Smart Home Engineer · คู่มือพี่ค่าย (ComCamp #25 · ม.ปลาย)

แตก ZIP แล้วเปิด `build/index.html` ใน Chrome หรือ Edge กด `F` เต็มจอ ลูกศรเปลี่ยนหน้า `G` เลือกบท `S` ดูบทพูด `P` แยกจอวิทยากร `C` ดู/ดาวน์โหลดโค้ด `.ino` ในหน้าที่มีไฟล์ (กดปุ่ม `เปิดชุดเต็มพร้อมบทเสริม` หรือเติม `?all=1` หากต้องการดูสไลด์สำรองรุ่นเดิม)

## เตรียมล่วงหน้าต่อคู่ (10–15 คู่ · ไม่ต้องซื้อเพิ่ม!)

- คอม 1 เครื่อง + มือถือ 1 เครื่อง + **Arduino Uno R3** + **NodeMCU 1.0 (ESP8266)** พร้อมสาย USB ที่ส่งข้อมูลได้ (ใช้ทีละบอร์ด ถอด USB ก่อนย้ายสายเสมอ ไม่ใช้ถ่าน 9V)
- **อุปกรณ์จากกล่อง Arduino Upgraded Learning Kit:** `LCD 1602 with IIC`, `RC522 RFID` (+ การ์ดขาว & พวงกุญแจ), `9G Servo`, `DHT11`, `LDR + R 10 kΩ`, `RGB Module`, `Buzzer`, `ปุ่มกด 4 ขา 2 ตัว`, `LED + R 220 Ω`, `Flame Sensor`, `Sound Sensor`, `Water Level Sensor`, `4×4 Keypad` (โบนัสกลุ่มประตูหน้าบ้าน)
- **ไลบรารี Arduino IDE ที่ต้องติดตั้งล่วงหน้า:**
  - `LiquidCrystal I2C` (by Frank de Brabander)
  - `MFRC522` (by GithubCommunity)
  - `Servo` (built-in)
  - `DHT sensor library` (by Adafruit) + `Adafruit Unified Sensor`
  - `Keypad` (by Mark Stanley, Alexander Brevig) — สำหรับทีมโบนัสประตูหน้าบ้าน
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

## วันที่สองบ่าย · Smart Home 4-Zone Hackathon (และ Tour วันที่ 3)

แบ่งกลุ่มรับผิดชอบคนละโซนของบ้าน (ใช้ Uno + NodeMCU + กล่องเซนเซอร์ที่มีร่วมกัน):
1. **ประตูหน้าบ้าน (2FA):** `RC522 RFID` + `4×4 Keypad` (`SmartHome_KeypadBonus.ino`) + `9G Servo` + `LCD`
2. **ห้องนั่งเล่น (Web Hub):** `ESP8266` + `DHT11` + `LDR` + `RGB` + Mobile Dashboard & IF-THEN Rules + OTA v2
3. **ห้องครัว / นิรภัย:** `Flame Sensor` + `Water Level` + `Alarm Latch` + `Buzzer` + `LCD`
4. **ห้องนอน / อ่านหนังสือ:** `Sound Sensor` (ปรบมือเปิดไฟ) + `LDR` + `9G Servo` ม่าน + `ESP8266`
