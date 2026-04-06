var kitchenLight = Shelly.getDevice("x"); // Kitchen light

Shelly.setActiveTime({ start: "19:00", duration: "240", days: [1, 2, 3, 4, 5, 6, 7] });

Shelly.setTriggerOnce(kitchenLight, "on == true", () => {
    kitchenLight.on = false;
});

Shelly.checkTimer(60);