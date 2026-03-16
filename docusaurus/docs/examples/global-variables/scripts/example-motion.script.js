var motionSensor = deviceFactory.getDevice("x"); // Motion Sensor
var device = deviceFactory.getDevice("y"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
  global.timer = 2; // global variable
}

function when() {
  return motionSensor.motion && motionSensor.illuminance < 5.0;
}

function doBlock() {
  device.on = {
    value: true,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: global.timer, unit: "minutes" },
  };
}