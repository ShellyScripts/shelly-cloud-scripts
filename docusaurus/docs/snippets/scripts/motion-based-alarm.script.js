var motionAlarm = Shelly.getAlarm("x"); // Motion Alarm
var motionSensor = Shelly.getDevice("y"); // Motion Sensor

motionSensor.setTriggerOnce("motion");

if (motionSensor.motion && motionSensor.illuminance < 5.0){
    motionAlarm.enable();
}
