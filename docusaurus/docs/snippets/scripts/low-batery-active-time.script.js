var motionSensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnAnyChange(motionSensor, "battery");

Shelly.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
});

if (motionSensor.battery < 20.0){
    Shelly.sendEmailNotification("Low battery!");
}
