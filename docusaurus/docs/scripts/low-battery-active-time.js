var motionSensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnAnyChange(motionSensor, "battery < 20.0", () => {
    if (Shelly.checkActiveTime({start: "17:00", duration: "180", days: [1, 2, 3, 4, 5]})) {
        Shelly.sendEmailNotification("Low battery!");
    }
});