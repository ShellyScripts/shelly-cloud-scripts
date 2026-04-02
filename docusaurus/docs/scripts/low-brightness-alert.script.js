var light = Shelly.getDevice("x");

function handleLight(){
    if (light.on && light.brightness < 30){
        Shelly.sendPhoneStandardNotification("Low light!");
    }
}

Shelly.setTriggerOnAnyChange(light, "on == true", handleLight);
Shelly.setRepeatedTrigger(light, "brightness < 30", handleLight);
