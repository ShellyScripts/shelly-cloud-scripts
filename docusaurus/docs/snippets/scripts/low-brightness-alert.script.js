var light = Shelly.getDevice("x");

Shelly.setTriggerOnAnyChange(light, "on");
Shelly.setRepeatedTrigger(light, "brightness", "<", 30);

if (light.brightness < 30){
    Shelly.sendPhoneStandardNotification("Low light!");
}
