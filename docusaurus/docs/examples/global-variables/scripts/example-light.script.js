var device = deviceFactory.getDevice("x"); // Light
var rgbLight = deviceFactory.getDevice("y"); // Color Light

function init() {
  device.setTriggerOnce("on");
  global.counter = 1;
}

function doBlock() {
  if (global.counter == 1) {
    rgbLight.on = true;
  }
  global.counter = 2;
}
