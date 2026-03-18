// Generated Parameters
const params = {};

var mainDoor = deviceFactory.getDevice("x"); // Stove
var houseLights = deviceFactory.getDevice("y"); // Color Light
var ac = deviceFactory.getDevice("z"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  sceneUtils.setActiveTime({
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