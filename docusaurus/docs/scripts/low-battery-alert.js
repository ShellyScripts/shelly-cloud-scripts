var humiditySensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(humiditySensor, "battery == 20", () => {
    Shelly.sendPhoneStandardNotification("Low battery: Your Sensor is at 20%");
});
