var relay1 = Shelly.getDevice("x"); // relay
var relay2 = Shelly.getDevice("y"); // Washing machine
var relay3 = Shelly.getDevice("z"); // Coffee machine
var relay4 = Shelly.getDevice("m"); // Humidity sensor

function handleRelays(){
    if (Shelly.checkSchedule("08:00", [1,2,3,4,5])) {
        relay1.on = { value: true, delay: "0s" };
        relay2.on = { value: true, delay: "1s" };
        relay3.on = { value: true, delay: "2s" };
        relay4.on = { value: true, delay: "3s" };
        relay1.on = { value: false, delay: "4s" };
        relay2.on = { value: false, delay: "5s" };
        relay3.on = { value: false, delay: "6s" };
        relay4.on = { value: false, delay: "7s" };
    }
}

Shelly.setTriggerOnce(relay1, "o1On == false", handleRelays);