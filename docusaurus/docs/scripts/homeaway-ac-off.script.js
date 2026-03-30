var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device

Shelly.setTriggerOnAnyChange(homeaway, "on");

if (!homeaway.on) {
    ac.off = true;
}