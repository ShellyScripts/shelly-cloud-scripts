var door = Shelly.getDevice("x");
var tv = Shelly.getDevice("y");

function handleDoorStatus(){
    if (Shelly.checkActiveTime({ start: "22:00", duration: "480", days: [1,2,3,4,5,6,7] })) {
        tv.on = false;
    }
}

Shelly.setTriggerOnAnyChange(door, "open == true", handleDoorStatus);