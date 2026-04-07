var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var coffee = Shelly.getDevice("y"); // Coffee

function handleMotion(){
  if (motionSensor.illuminance < 5.0){
    coffee.o1On = {
      value: true,
      timeout: "2m",
      delay: "1s",
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleMotion);