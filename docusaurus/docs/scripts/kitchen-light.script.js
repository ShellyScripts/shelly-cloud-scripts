var kitchenLight = Shelly.getDevice("x"); // Light
var coffeeMachine = Shelly.getDevice("y"); // Coffee

Shelly.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
});

if (Shelly.checkSchedule("07:00", [1, 2, 3, 4, 5])) {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}