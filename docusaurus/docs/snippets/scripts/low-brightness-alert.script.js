var light = Shelly.getDevice("x");

light.setTriggerOnAnyChange("on");
light.setRepeatedTrigger("brightness < 30");

if (light.brightness < 30){
    Shelly.sendPhoneStandardNotification("Low light!");
}
