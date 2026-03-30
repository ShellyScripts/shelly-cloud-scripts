var lightsensor = Shelly.getDevice("x"); // Motion Sensor

if (lightSensor.illuminance < 50){
    Shelly.sendPhoneStandardNotification("Low light detected: " + lightSensor.illuminance + " lx");
}
