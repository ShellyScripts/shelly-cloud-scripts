var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

Shelly.setTriggerOnce(button, "o1PressedTwice", () => {
    if (dwSensor.open && motionSensor.motion){
        sceneUtils.sendPhoneStandardNotification("alert");
    }
});
