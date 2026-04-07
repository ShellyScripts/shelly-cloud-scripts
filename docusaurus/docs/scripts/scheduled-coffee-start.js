var coffee = Shelly.getDevice("x");
var motionSensor = Shelly.getDevice("y");

function turnOnCoffee(){
    if (Shelly.checkSchedule("10:00", [6, 7])) {
        coffee.on = true;
        Shelly.sendPhoneStandardNotification("Coffee machine is ON");
        coffee.o1On = {
            value: false,
            delay: "90s"
        };
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnCoffee);