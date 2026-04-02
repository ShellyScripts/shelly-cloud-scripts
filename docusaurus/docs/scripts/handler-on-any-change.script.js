function handleMotion() {
  if (motionSensor.motion == true) {
    light.turnOn();
  }
}

Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleMotion);