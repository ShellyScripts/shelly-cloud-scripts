function handleMotion() {
  light.turnOn();
}

Shelly.setTriggerOnce(motionSensor, "motion", handleMotion);