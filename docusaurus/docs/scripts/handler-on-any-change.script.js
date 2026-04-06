var motionSensor = Shelly.getDevice("x"); // Living room motion sensor
var light = Shelly.getDevice("y"); // Living room light

Shelly.setTriggerOnce(motionSensor, "motion", () => {
    light.turnOn();
});