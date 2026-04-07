var motionSensor = Shelly.getDevice("x");
var coffee = Shelly.getDevice("y");

function changeCoffeeStatusOnMotion(){
  if (motionSensor.illuminance < 5.0){
    coffee.o1On = {
      value: true,
      timeout: "2m",
      delay: "1s",
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", changeCoffeeStatusOnMotion);