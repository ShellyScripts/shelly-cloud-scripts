var motionSensor = Shelly.getDevice("x"); // Motion Sensor

if (motionSensor.motion){
    Shelly.sendPhoneStandardNotification("Motion detected");
}
