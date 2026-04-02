var lights = Shelly.getDevice("x"); // Lights
var tempSensor = Shelly.getDevice("y"); // Temperature Sensor
var motionSensor = Shelly.getDevice("z"); // Motion Sensor
var ac = Shelly.getDevice("m"); // Air Conditioner

function handleTemperature() {
  ac.on = true;
}

Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);

Shelly.setTriggerOnAnyChange(motionSensor, "motion", () => {
  lights.on = true;
});