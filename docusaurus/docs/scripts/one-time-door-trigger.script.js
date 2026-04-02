var dwSensor = Shelly.getDevice("x"); // Door Sensor
var device = Shelly.getDevice("y"); // Light
var rgbLight = Shelly.getDevice("z"); // Color Light

function handleDoorSensor(){
    device.on = true;
    rgbLight.on = true;
}

Shelly.setActiveTime({
    start: "17:00",
    duration: "600",
    days: [1, 2, 3, 4, 5, 6, 7],
});

Shelly.setTriggerOnce(dwSensor, "open == true", handleDoorSensor);