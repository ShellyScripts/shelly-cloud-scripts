var motionAlarm = Shelly.getAlarm("x");
var motionSensor = Shelly.getDevice("y"); // Motion Sensor

Shelly.setTriggerOnce(motionSensor, "motion");

if (motionSensor.motion && motionSensor.illuminance < 5.0) {
  motionAlarm.enable();
}
