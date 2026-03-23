var button = Shelly.getDevice("x"); // Button
var light = Shelly.getDevice("y"); // Light

button.setTriggerOnce("o1PressedOnce");

if (button.o1PressedOnce) {
    light.off = true;
    Shelly.logActivity();
}
