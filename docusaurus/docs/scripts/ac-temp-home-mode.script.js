const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Light
var tempSensor = Shelly.getDevice("y"); //Livingroom Temperature
var homeaway = Virtual.getDevice("z_200"); // Home Away - virtual variable

Shelly.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
});

Shelly.setTriggerOnAnyChange(homeaway, "on == true");
Shelly.setRepeatedTrigger(tempSensor, ("temperature <" + params.minTemp));
Shelly.setRepeatedTrigger(tempSensor, ("temperature >" + params.maxTemp));

var isHomeAwayOff = !homeaway.on;
var isHomeAwayOn  = homeaway.on;
var isTempTooLow  = tempSensor.temperature < params.minTemp;
var isTempTooHigh = tempSensor.temperature > params.maxTemp;
var isTempOutOfRange = isTempTooLow || isTempTooHigh;

var condition = isHomeAwayOff || (isHomeAwayOn && isTempOutOfRange);

if (condition) {
  if (isHomeAwayOff) {
    ac.off = true;
  } else if (isTempTooLow) {
    ac.on = true;
  } else if (isTempTooHigh) {
    ac.on = false;
  }
}