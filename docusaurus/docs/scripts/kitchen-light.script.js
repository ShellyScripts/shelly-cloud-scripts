var kitchenLight = Shelly.getDevice("x");
var coffeeMachine = Shelly.getDevice("y");

if (Shelly.checkSchedule("07:00", [1, 2, 3, 4, 5])) {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
