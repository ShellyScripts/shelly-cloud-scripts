var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

var condition = (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;

if (condition) {
  sceneUtils.sendPhoneStandardNotification("alert");
}