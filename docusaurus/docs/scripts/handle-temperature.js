var lights = Shelly.getDevice("x");
var tempSensor = Shelly.getDevice("y");
var motionSensor = Shelly.getDevice("z");
var ac = Shelly.getDevice("m");


Shelly.setTriggerOnce(tempSensor, "temperature > 27", () => ac.on = true);
Shelly.setTriggerOnce(motionSensor, "motion", () => lights.on = true);