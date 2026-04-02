var device = Shelly.getDevice("x"); // Light
var rgbLight = Shelly.getDevice("y"); // Color Light

global.counter = 0; // global variable

function handleCounter(){
  global.counter++;
  if (global.counter == 1) {
    rgbLight.on = true;
  }
}

Shelly.setTriggerOnce(device, "on == true", handleCounter);

