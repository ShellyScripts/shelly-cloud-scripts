var motionSensor = Shelly.getDevice("x"); // Motion Sensor

function handleMotion(){
    Shelly.sendPhoneStandardNotification("Motion detected");
}

Shelly.setTriggerOnce(motionSensor, "motion", handleMotion);
