const params = {
    day: "13",
    month: "02",
    year: "2026"
}

var tv = Shelly.getDevice("x");
var computer = Shelly.getDevice("y");

function turnOffTVAndPC(){
    if (Shelly.checkDateTime(`${params.year}-${params.month}-${params.day} 22:30`)){
        tv.on = false;
        computer.on = false;

        Shelly.sendPhoneStandardNotification("Devices are turned off");
    }
}

Shelly.setTriggerOnce(tv, "on == true", turnOffTVAndPC)

