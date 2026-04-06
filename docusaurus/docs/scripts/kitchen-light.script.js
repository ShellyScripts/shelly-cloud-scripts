  var kitchenLight = Shelly.getDevice("x");
  var coffeeMachine = Shelly.getDevice("y");

<<<<<<< HEAD
if (Shelly.checkSchedule("07:00", [1, 2, 3, 4, 5])) {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
=======
  Shelly.setActiveTime({
      start: "00:00",
      duration: "1439",
      days: [1, 2, 3, 4, 5, 6, 7]
  });

  Shelly.setScheduleTrigger("07:00", [1, 2, 3, 4, 5], () => {
      kitchenLight.on = true;
      coffeeMachine.on = true;
  });
>>>>>>> 4f21f160cdad7d0e19a80abcc0cb815b1b88d51d
