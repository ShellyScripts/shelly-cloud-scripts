var coffee = Shelly.getDevice("x");
var motionSensor = Shelly.getDevice("y");

function turnOnCoffee(){
    if (Shelly.checkSchedule("10:00", [6, 7])) {
        Shelly.sendPhoneStandardNotification("Coffee machine is ON");
        coffee.o1On = {
            value: true,
            timeout: "10m"
        };
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnCoffee);