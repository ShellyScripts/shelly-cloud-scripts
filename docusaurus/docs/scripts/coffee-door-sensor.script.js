var dwSensor = Shelly.getDevice("x"); // Door Sensor
var coffee = Shelly.getDevice("y"); // Coffee

function handlero1On(){
    coffee.o1On = {
        value: true,
        timeout: "30s",
        delay: "3s"
    };
}

Shelly.setTriggerOnce(dwSensor, "open == true", handlero1On);