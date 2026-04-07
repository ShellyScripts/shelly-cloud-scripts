var colorLight = Shelly.getDevice("y");

function turnOnLightOnEvenings(){
    if (Shelly.checkShedule("19:30", [1, 2, 3, 4, 5, 6, 7])) {
        colorLight.on = true;
    } 
}

Shelly.setTriggerOnce(colorLight, "off == true", turnOnLightOnEvenings)