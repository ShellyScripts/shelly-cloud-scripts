var homeaway = Virtual.getDevice("x_200"); // Home Away - virtual device

homeaway.setTriggerOnAnyChange("on");

if (!homeaway.on) {
    ac.off = true;
}