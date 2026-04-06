var motionSensor = Shelly.getDevice("x"); // Motion Sensor
var device = Shelly.getDevice("y"); // Coffee

global.timer = "2m";

function handleTimer(){
  if(motionSensor.illuminance < 5.0) {
    device.on = {
      value: true,
      delay: "1s",
      timeout: global.timer
    };
  }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleTimer);