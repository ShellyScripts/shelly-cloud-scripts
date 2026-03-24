var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var coffee = Shelly.getDevice("y"); // Coffee

motionSensor.setTriggerOnce("motion");

if (motionSensor.motion && motionSensor.illuminance < 5.0){
  coffee.o1On = {
    value: true,
    timeout: { wait: 2, unit: "minutes" },
    delay: { wait: 1, unit: "seconds" },
  };
}
