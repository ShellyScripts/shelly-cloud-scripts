var motionAlarm = sceneFactory.getAlarm("x");
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnce("motion");
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}

function doBlock() {
  motionAlarm.enable();
}