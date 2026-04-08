var kitchenLight = Shelly.getDevice("x");

Shelly.setTimerTrigger(60, () => kitchenLight.on = false); // turn off after 60 minutes