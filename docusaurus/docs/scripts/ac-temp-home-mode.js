const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Air conditioner
var tempSensor = Shelly.getDevice("y"); // Temperature sensor
var homeaway = Virtual.getDevice("z_200"); // Home Away - virtual variable

function handleHomeAway(){
  ac.off = true;
}

function handleTempLow(){
  if (Shelly.checkActiveTime({start: "10:00", duration: "600", days: [1, 2, 3, 4, 5, 6, 7]})){
      ac.on = true;
  }
}

function handleTempHigh(){
  ac.on = false;
}

Shelly.setTriggerOnAnyChange(homeaway, "on == true", handleHomeAway);
Shelly.setRepeatedTrigger(tempSensor, ("temperature <" + params.minTemp), handleTempLow);
Shelly.setRepeatedTrigger(tempSensor, ("temperature >" + params.maxTemp), handleTempHigh);
