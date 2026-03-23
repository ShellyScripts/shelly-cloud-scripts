// Generated Parameters
const params = {};

var mainDoor = Shelly.getDevice("x"); // Stove
var houseLights = Shelly.getDevice("y"); // Color Light
var ac = Shelly.getDevice("z"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  Shelly.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return houseLights.on || ac.on;
}

function doBlock() {
  houseLights.off = true;
  ac.off = true;
}
