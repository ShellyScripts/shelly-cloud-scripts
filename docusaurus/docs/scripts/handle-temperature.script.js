var lights = Shelly.GetDevice("x"); // Lights
var tempSensor = Shelly.GetDevice("y"); // Temperature Sensor
var motionSensor = Shelly.GetDevice("z"); // Motion Sensor
var ac = Shelly.GetDevice("m"); // Air Conditioner

function handleTemperature() {
  ac.on = true;
}

Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);

Shelly.setTriggerOnAnyChange(motionSensor, "motion", () => {
  lights.on = true;
});