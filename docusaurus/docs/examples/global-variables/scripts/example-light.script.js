var device = Shelly.getDevice("x"); // Light
var rgbLight = Shelly.getDevice("y"); // Color Light

Shelly.setTriggerOnce(device, "on");
global.counter = 1;

if (global.counter == 1) {
  rgbLight.on = true;
}

global.counter = 2;
