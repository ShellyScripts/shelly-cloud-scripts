// --- initialization ---
var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var button = Shelly.getDevice("y"); // Button

// --- register a trigger ---
Shelly.setTriggerOnce(button, "o1PressedTwice", () => {
  if (motionSensor.motion){
    Shelly.sendPhoneStandardNotification("alert");
  }
});
