var motionAlarm = Shelly.getAlarm("x"); // Motion Alarm
var motionSensor = Shelly.getDevice("y"); // Motion Sensor

function handleAlarm(){
    if (motionSensor.illuminance < 5.0) {
        motionAlarm.enable();
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleAlarm);

