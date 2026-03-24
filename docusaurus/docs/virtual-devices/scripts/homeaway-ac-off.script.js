var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device

function init() {
  homeaway.setTriggerOnAnyChange("on");
}

function doBlock() {
  if (!homeaway.on) {
    ac.off = true;
  }
}