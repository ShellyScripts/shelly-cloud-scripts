// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Air conditioner
var tempSensor = Shelly.getDevice("y"); //Livingroom Temperature

Shelly.setActiveTime({
    start: "10:00",
    duration: "500",
    days: [6, 7],
});

Shelly.setRepeatedTrigger(tempSensor, ("temperature < " + params.minTemp), () => {
  ac.on = true;
});
Shelly.setRepeatedTrigger(tempSensor, ("temperature > " + params.maxTemp), () => {
  ac.on = false;
});