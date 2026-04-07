// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = Shelly.getDevice("x"); // Air conditioner
var tempSensor = Shelly.getDevice("y"); // Temperature sensor

function lowTemperature(){
  if (Shelly.checkActiveTime({ start: "10:00", duration: "500", days: [6, 7] })){
    ac.on = true;
  }
}


Shelly.setRepeatedTrigger(tempSensor, ("temperature < " + params.minTemp), lowTemperature);
Shelly.setRepeatedTrigger(tempSensor, ("temperature > " + params.maxTemp), () => ac.on = false);