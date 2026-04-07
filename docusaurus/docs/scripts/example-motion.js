var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var coffee = Shelly.getDevice("y"); // Coffee

global.timer = "2m";

function turnOnCoffee(){
  if(motionSensor.illuminance < 5.0) {
    coffee.on = {
      value: true,
      delay: "1s",
      timeout: global.timer
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", turnOnCoffee);