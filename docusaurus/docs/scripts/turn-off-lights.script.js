var mainDoor = Shelly.getDevice("x"); // Stove
var houseLights = Shelly.getDevice("y"); // Color Light
var ac = Shelly.getDevice("z"); // Air conditioner

function handleLightsAC() {
    if (Shelly.checkActiveTime(start: "06:00", duration: "300", days: [1, 2, 3, 4, 5])) {
        if (houseLights.on || ac.on) {
            houseLights.off = true;
            ac.off = true;
        }
    }
}

Shelly.setTriggerOnce(mainDoor, "closed", handleLightsAC);