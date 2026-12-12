// Uno. Mic AO A1, knob A2. Common cathode RGB with resistors.
const int GAP_MS = 900;
bool on = false, first = false, quiet = true;
unsigned long hit = 0, report = 0;
int peak = 0;
void setup() {
  Serial.begin(9600);
  for (int p=9; p<=11; p++) pinMode(p, OUTPUT);
}
void loop() {
  int limit = analogRead(A2);
  int lo = 1023, hi = 0;
  unsigned long start = millis();
  while (millis() - start < 25) {
    int v = analogRead(A1);
    lo = min(lo, v);
    hi = max(hi, v);
  }
  int sound = hi - lo;
  peak = max(peak, sound);
  unsigned long now = millis();
  if (first && now - hit > GAP_MS) first = false;
  if (sound > limit && quiet && now - hit >= 200) {
    if (first) {
      on = !on;
      Serial.println(on ? "ON" : "OFF");
      analogWrite(9, on ? 200 : 0);
      analogWrite(10, on ? 90 : 0);
      analogWrite(11, on ? 20 : 0);
    } else Serial.println("ONE");
    first = !first;
    hit = now;
  }
  quiet = sound <= limit;
  if (now - report >= 300) {
    Serial.print("Peak="); Serial.print(peak);
    Serial.print(" Limit="); Serial.println(limit);
    peak = 0;
    report = now;
  }
}
