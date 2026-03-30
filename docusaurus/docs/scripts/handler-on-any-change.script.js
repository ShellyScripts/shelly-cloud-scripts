function handleMotion() {
  if (motionSensor.motion == true) {
    light.turnOn();
  }
}

function init() {
  Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleMotion);
}