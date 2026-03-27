var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var coffee = Shelly.getDevice("y"); // Coffee

Shelly.setTriggerOnce(motionSensor, "motion");

if (motionSensor.motion && motionSensor.illuminance < 5.0){
  coffee.o1On = {
    value: true,
    timeout: "2m",
    delay: "1s",
  };
}
