var button = Shelly.getDevice("x"); // Button
var coffee = Shelly.getDevice("y"); // Coffee
var light = Shelly.getDevice("z"); // Light

global.counter = 0; // global variable
Shelly.setTriggerOnce(button, "pressedOnce");

if(button.pressedOnce) {
  global.counter++;
  if (global.counter == 2) {
    coffee.on = true;
  } else if (global.counter == 1) {
    light.on = true;
  } else {
    global.counter = 0;
  }
}
