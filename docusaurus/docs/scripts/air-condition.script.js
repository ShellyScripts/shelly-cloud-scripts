// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Air conditioner
var tempSensor = Shelly.getDevice("y"); //Livingroom Temperature

Shelly.setRepeatedTrigger(tempSensor, ("temperature < " + params.minTemp));
Shelly.setRepeatedTrigger(tempSensor, ("temperature > " + params.maxTemp));

Shelly.setActiveTime({
    start: "10:00",
    duration: "500",
    days: [6, 7],
  });

var condition = tempSensor.temperature < params.minTemp ||
                tempSensor.temperature > params.maxTemp;

if (condition) {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}