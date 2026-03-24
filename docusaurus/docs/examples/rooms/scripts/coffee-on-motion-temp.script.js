var livingroomTemperature = Shelly.getDevice("x"); // Livingroom Temperature
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var device = Shelly.getDevice("z"); // Coffee

motionSensor.setTriggerOnce("motion");
livingroomTemperature.setTriggerOnce("temperature == 25");

var condition = motionSensor.motion &&
                motionSensor.illuminance < 5.0 &&
                livingroomTemperature.temperature == 25;

if (condition) {
  device.off = {
    value: false,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: 2, unit: "minutes" },
  };
}