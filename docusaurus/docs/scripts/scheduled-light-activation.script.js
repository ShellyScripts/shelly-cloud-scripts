var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var colorLight = Shelly.getDevice("y"); // Color Light

function handleColorLight(){
    if (Shelly.checkSchedule("19:30", 1, 2, 3, 4, 5, 6, 7)){
        colorLight.on = true;
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleColorLight);

