var humiditySensor = Shelly.getDevice("x"); // Humidity sensor

Shelly.setTriggerOnce(humiditySensor, "battery == 20", () => {
    Shelly.sendPhoneStandardNotification("Low battery: Your Sensor is at " + humiditySensor.battery + "%");
});
