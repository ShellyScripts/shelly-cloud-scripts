var someSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(someSensor, "battery == 20", () => {
    Shelly.sendPhoneStandardNotification("Low battery: Your Sensor is at " + someSensor.battery + "%");
});
