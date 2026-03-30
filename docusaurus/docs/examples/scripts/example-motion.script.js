var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var device = Shelly.getDevice("y"); // Coffee

Shelly.setTriggerOnce(motionSensor, "motion");
global.timer = 2; // global variable

var condition = motionSensor.motion && motionSensor.illuminance < 5.0;

if(condition) {
  device.on = {
    value: true,
    delay: "1s",
    timeout: "2m" // global.timer
  };
}
