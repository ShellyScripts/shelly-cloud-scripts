  var kitchenLight = Shelly.getDevice("x");

<<<<<<< HEAD
function handleKitchenLight(){
    if (Shelly.checkActiveTime({ start: "19:00", duration: "240", days: [1, 2, 3, 4, 5, 6, 7] })){
        kitchenLight.on = false;
    }

    Shelly.checkTimer(60);
}

Shelly.setTriggerOnce(kitchenLight, "on == true", handleKitchenLight);
=======
  Shelly.setActiveTime({
      start: "19:00",
      duration: "240",
      days: [1, 2, 3, 4, 5, 6, 7]
  });

  Shelly.setTriggerOnce(kitchenLight, "on == true", () => {
      kitchenLight.on = false;
  });

  Shelly.setTimerTrigger(60, () => {
      kitchenLight.on = false;
  });
>>>>>>> 4f21f160cdad7d0e19a80abcc0cb815b1b88d51d
