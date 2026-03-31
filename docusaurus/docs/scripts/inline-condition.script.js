var dwSensor = Shelly.getDevice("x"); // Door Sensor
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var button = Shelly.getDevice("z"); // Button

function init() {
  Shelly.setTriggerOnce(button, "o1PressedTwice");
}

if ((dwSensor.open && motionSensor.motion) || button.o1PressedTwice) {
  Shelly.sendPhoneStandardNotification("alert");
}