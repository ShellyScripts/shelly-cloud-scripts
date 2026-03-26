var dwSensor = Shelly.getDevice("x"); // Door Sensor
var coffee = Shelly.getDevice("y"); // Coffee

dwSensor.setTriggerOnce("open");

coffee.o1On = {
    value: true,
    timeout: "30s",
    delay: "3s"
};