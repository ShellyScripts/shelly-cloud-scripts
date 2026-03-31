// --- initialization ---
var dwSensor = Shelly.getDevice("x"); // Door Sensor
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var button = Shelly.getDevice("z"); // Button
// ---

// --- register a trigger ---
Shelly.setTriggerOnce(button, "o1PressedTwice");
// --- 

// --- condition evaluation ---
var condition = (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
// ---

if (condition) {  // condition == true
  // --- action execution ---
  Shelly.sendPhoneStandardNotification("alert");
  // ---
}
