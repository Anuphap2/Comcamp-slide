// Uno R3: pushbutton between pin 2 and GND. Serial Monitor 9600.
const int BUTTON = 2;
const int TICKETS = 3;  // Change this number to match the paper tickets.
int called = 0;

void setup() {
  Serial.begin(9600);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.println("Ready: press the button");
}

void loop() {
  if (digitalRead(BUTTON) == HIGH) return;
  delay(30);
  if (digitalRead(BUTTON) == HIGH) return;

  if (called < TICKETS) {
    called = called + 1;
    Serial.print("Calling: ");
    Serial.println(called);
  } else {
    Serial.println("Queue empty");
  }

  // Wait for release so holding the button counts only once.
  while (digitalRead(BUTTON) == LOW) delay(10);
  delay(30);
}
