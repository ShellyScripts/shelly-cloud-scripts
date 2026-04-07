const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Air conditioner
var tempSensor = Shelly.getDevice("y"); // Temperature sensor
var homeaway = Virtual.getDevice("z_200"); // Home Away - virtual variable

function acOffHomeAway(){
  ac.off = true;
}

function lowTemperature(){
  if (Shelly.checkActiveTime({start: "10:00", duration: "600", days: [1, 2, 3, 4, 5, 6, 7]})){
      ac.on = true;
  }
}

function highTemperature(){
  ac.on = false;
}

Shelly.setTriggerOnAnyChange(homeaway, "on == true", acOffHomeAway);
Shelly.setRepeatedTrigger(tempSensor, ("temperature <" + params.minTemp), lowTemperature);
Shelly.setRepeatedTrigger(tempSensor, ("temperature >" + params.maxTemp), highTemperature);
