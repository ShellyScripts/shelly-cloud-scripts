var kitchenLight = Shelly.getDevice("x");

function handleKitchenLight(){
    if (Shelly.checkActiveTime({ start: "19:00", duration: "240", days: [1, 2, 3, 4, 5, 6, 7] })){
        kitchenLight.on = false;
    }

    Shelly.checkTimer(60);
}

Shelly.setTriggerOnce(kitchenLight, "on == true", handleKitchenLight);

