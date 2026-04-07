var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var button = Shelly.getDevice("y"); // Button

Shelly.setTriggerOnce(button, "o1PressedTwice", () => {
  if (motionSensor.motion){
    Shelly.sendPhoneStandardNotification("Alert: Motion is currently detected when the button was double-pressed.");
  }
});

