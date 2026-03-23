var kitchenLight = Shelly.getDevice("x"); // Light
var coffeeMachine = Shelly.getDevice("y"); // Coffee

function init() {
  Shelly.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return Shelly.checkSchedule("07:00", [1, 2, 3, 4, 5]);
}

function doBlock() {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
