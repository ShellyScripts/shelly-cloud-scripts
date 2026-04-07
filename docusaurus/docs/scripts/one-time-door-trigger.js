var dwSensor = Shelly.getDevice("x"); // Door Sensor
var light = Shelly.getDevice("y"); // Light
var rgbLight = Shelly.getDevice("z"); // Color Light

function turnOnLightsWhenOpened() {
    if (Shelly.checkActiveTime({start: "17:00", duration: "600", days: [1, 2, 3, 4, 5, 6, 7]})) {
        light.on = true;
        rgbLight.on = true;
    }
}

Shelly.setTriggerOnce(dwSensor, "open == true", turnOnLightsWhenOpened);