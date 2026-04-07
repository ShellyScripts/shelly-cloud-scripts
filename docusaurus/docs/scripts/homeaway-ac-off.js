var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device
var ac = Shelly.getDevice("y"); // Living room Air Conditioner

Shelly.setTriggerOnAnyChange(homeaway, "on == false", () => {
    ac.off = true;
});