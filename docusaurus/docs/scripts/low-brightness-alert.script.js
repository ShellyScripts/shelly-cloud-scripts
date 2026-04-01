var light = Shelly.getDevice("x");

Shelly.setTriggerOnAnyChange(light, "on == true");
Shelly.setRepeatedTrigger(light, "brightness < 30");

if (light.on && light.brightness < 30){
    Shelly.sendPhoneStandardNotification("Low light!");
}
