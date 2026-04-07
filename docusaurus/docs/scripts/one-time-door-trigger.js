var dwSensor = Shelly.getDevice("x"); // Door Sensor
var device = Shelly.getDevice("y"); // Light
var rgbLight = Shelly.getDevice("z"); // Color Light

function handleDoorSensor() {
    if (Shelly.checkActiveTime(start: "17:00", duration: "600", days: [1, 2, 3, 4, 5, 6, 7])) {
        device.on = true;
        rgbLight.on = true;
    }
}

Shelly.setTriggerOnce(dwSensor, "open == true", handleDoorSensor);