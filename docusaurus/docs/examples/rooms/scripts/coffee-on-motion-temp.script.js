var livingroomTemperature = Shelly.getDevice("x"); // Livingroom Temperature
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var device = Shelly.getDevice("z"); // Coffee

Shelly.setTriggerOnce(motionSensor, "motion");
Shelly.setTriggerOnce(livingroomTemperature, "temperature == 25");

var condition = motionSensor.motion &&
                motionSensor.illuminance < 5.0 &&
                livingroomTemperature.temperature == 25;

if (condition) {
  device.off = {
    value: false,
    delay: "1s",
    timeout: "2m"
  };
}