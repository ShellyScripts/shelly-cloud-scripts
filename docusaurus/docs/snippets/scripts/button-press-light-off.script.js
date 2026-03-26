var button = Shelly.getDevice("x"); // Button
var light = Shelly.getDevice("y"); // Light

Shelly.setTriggerOnce(button, "o1PressedOnce");

if (button.o1PressedOnce) {
    light.off = true;
    Shelly.logActivity();
}
