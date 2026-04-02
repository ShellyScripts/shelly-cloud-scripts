var lightsensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnce(lightsensor, "illuminance < 50", () => {
    Shelly.sendPhoneStandardNotification("Low light detected: " + lightSensor.illuminance + " lx");
});
