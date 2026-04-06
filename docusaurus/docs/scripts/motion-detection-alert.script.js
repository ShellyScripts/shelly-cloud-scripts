var motionSensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnce(motionSensor, "motion", () => {
    Shelly.sendPhoneStandardNotification("Motion detected");
});