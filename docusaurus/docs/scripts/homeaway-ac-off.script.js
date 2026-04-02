var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device

Shelly.setTriggerOnAnyChange(homeaway, "on == false", () => {
    ac.off = true;
});
