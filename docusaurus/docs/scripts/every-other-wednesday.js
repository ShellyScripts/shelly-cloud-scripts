var coffee = Shelly.getDevice("x");

global.everyOtherToggle = 0;

function turnOnCoffee() {
    if (Shelly.checkSchedule("13:40", [3])) {
        global.everyOtherToggle++;

        if (global.everyOtherToggle == 2) {
            coffee.on = true;
            global.everyOtherToggle = 0;
        }
    }
}

Shelly.setTriggerOnce(coffee, "off == true", turnOnCoffee);