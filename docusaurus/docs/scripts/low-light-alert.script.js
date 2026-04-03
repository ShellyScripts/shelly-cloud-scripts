var lightsensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnAnyChange(lightsensor, "illuminance < 50", () => {
    Shelly.sendPhoneStandardNotification("Low light detected: " + lightSensor.illuminance + " lx");
});