const int SOUND_PIN = A0;
const unsigned long WINDOW_MS = 50;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int low = 1023;
  int high = 0;
  const unsigned long start = millis();

  while (millis() - start < WINDOW_MS) {
    const int sample = analogRead(SOUND_PIN);
    if (sample < low) low = sample;
    if (sample > high) high = sample;
  }

  // Raw peak-to-peak ADC counts within this time window.
  Serial.println(high - low);
  delay(50);
}
