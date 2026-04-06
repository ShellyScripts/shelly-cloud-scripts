var coffee = Shelly.getDevice("x"); // Coffee machine

function handleCoffee(){
    if (Shelly.checkSchedule("13:40", [3])) {
        if (!global.everyOtherToggle) {
            global.everyOtherToggle = 0;
        }
        
        global.everyOtherToggle++; // global.everyOtherToggle = global.everyOtherToggle + 1
        
        if (global.everyOtherToggle >= 2) {
            coffee.on = true;
            global.everyOtherToggle = 0;
        }
    }
}

Shelly.setTriggerOnce(coffee, "on == false", handleCoffee);