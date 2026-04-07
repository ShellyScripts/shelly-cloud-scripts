var motionSensor = Shelly.getDevice("x");
var tempSensor = Shelly.getDevice("y");
var lights = Shelly.getDevice("z");
var ac = Shelly.getDevice("m");

Shelly.setTriggerOnce(motionSensor, "motion", () => lights.on = true);
Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", () => ac.on = true);