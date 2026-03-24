var dwSensor = Shelly.getDevice("x"); // Door Sensor
var coffee = Shelly.getDevice("y"); // Coffee

dwSensor.setTriggerOnce("open");

coffee.o1On = {
    value: true,
    timeout: { wait: 30, unit: "seconds" },
    delay: { wait: 3, unit: "seconds" },
};