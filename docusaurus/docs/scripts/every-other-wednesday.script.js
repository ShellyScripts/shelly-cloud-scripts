var device = Shelly.getDevice("x"); // Coffee machine

if (Shelly.checkSchedule("13:40", [3])) {
    if (!global.everyOtherToggle) {
        global.everyOtherToggle = 0;
    }
    
    global.everyOtherToggle++; // global.everyOtherToggle = global.everyOtherToggle + 1
    
    if (global.everyOtherToggle >= 2) {
        device.on = true;
        global.everyOtherToggle = 0;
    }
}