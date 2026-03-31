var dwSensor = Shelly.getDevice("x"); // Door Sensor
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var button = Shelly.getDevice("z"); // Button

Shelly.setTriggerOnce(button, "o1PressedTwice");

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  Shelly.sendPhoneStandardNotification("alert");
}

if (when()) {
  doBlock();
}