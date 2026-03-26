var dwSensor = Shelly.getDevice("x"); // Door Sensor
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var button = Shelly.getDevice("z"); // Button

Shelly.setTriggerOnce(button, "o1PressedTwice");

var condition = (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;

if (condition) {
  Shelly.sendPhoneStandardNotification("alert");
}
