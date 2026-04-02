// --- initialization ---
var dwSensor = Shelly.getDevice("x"); // Door Sensor
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var button = Shelly.getDevice("z"); // Button

// --- register a trigger ---
Shelly.setTriggerOnce(button, "o1PressedTwice", () => {
  if (dwSensor.open && motionSensor.motion){
    Shelly.sendPhoneStandardNotification("alert");
  }
});
