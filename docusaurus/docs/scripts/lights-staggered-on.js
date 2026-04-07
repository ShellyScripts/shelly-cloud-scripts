const params = {
  delay1: "5s",
  delay2: "12s",
  delay3: "23s",
};

var light1 = Shelly.getDevice("x"); // Light 1
var light2 = Shelly.getDevice("y"); // Light 2
var light3 = Shelly.getDevice("z"); // Light 3

function handleLights(){
    if (Shelly.checkSchedule("19:00", [1,2,3,4,5,6,7])) {
        light1.on = { value: true, delay: params.delay1 };
        light2.on = { value: true, delay: params.delay2 };
        light3.on = { value: true, delay: params.delay3 };
    }
}

Shelly.setTriggerOnce(light1, "on == false", handleLights);