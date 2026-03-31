var dwSensor = Shelly.getDevice("x"); // Door Sensor
var coffee = Shelly.getDevice("y"); // Coffee

Shelly.setTriggerOnce(dwSensor, "open == true");

coffee.o1On = {
    value: true,
    timeout: "30s",
    delay: "3s"
};