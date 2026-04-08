var livingroomTemperature = Shelly.getDevice("x");
var motionSensor = Shelly.getDevice("y");
var coffee = Shelly.getDevice("z");

function changeCoffeeState() {
  var condition = motionSensor.motion &&
                  motionSensor.illuminance < 5.0 &&
                  livingroomTemperature.temperature > 25;

  if (condition) {
    coffee.off = {
      value: false,
      delay: "1s",
      timeout: "2m"
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", changeCoffeeState);
Shelly.setTriggerOnAnyChange(livingroomTemperature, "temperature > 25", changeCoffeeState);
