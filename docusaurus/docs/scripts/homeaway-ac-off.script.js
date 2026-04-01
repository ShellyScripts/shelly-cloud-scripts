var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device

Shelly.setTriggerOnAnyChange(homeaway, "on == true");

if (!homeaway.on) {
    ac.off = true;
}