var livingroomTemperature = Shelly.getDevice("x"); // Livingroom Temperature
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var coffee = Shelly.getDevice("z"); // Coffee

function changeCoffeeState() {
  var condition = motionSensor.motion &&
                  motionSensor.illuminance < 5.0 &&
                  livingroomTemperature.temperature == 25;

  if (condition) {
    coffee.off = {
      value: false,
      delay: "1s",
      timeout: "2m"
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", changeCoffeeState);
Shelly.setTriggerOnAnyChange(livingroomTemperature, "temperature == 25", changeCoffeeState);
