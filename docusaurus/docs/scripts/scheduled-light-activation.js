var colorLight = Shelly.getDevice("y");

Shelly.setScheduleTrigger("19:30", [1, 2, 3, 4, 5, 6, 7], () => {
    colorLight.on = true;
});