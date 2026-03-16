var button = deviceFactory.getDevice("x"); // Button
var coffee = deviceFactory.getDevice("y"); // Coffee
var light = deviceFactory.getDevice("z"); // Light

function init() {
  global.counter = 0; // global variable
  button.setTriggerOnce("pressedOnce");
}
function when() {
  button.pressedOnce;
}
function doBlock() {
  global.counter++;
  if (global.counter == 2) {
    coffee.on = true;
  } else if (global.counter == 1) {
    light.on = true;
  } else {
    global.counter = 0;
  }
}