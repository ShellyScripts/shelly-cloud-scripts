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
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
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