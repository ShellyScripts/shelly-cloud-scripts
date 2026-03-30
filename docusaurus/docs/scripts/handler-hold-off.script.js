function handleHighTemp() {
  ac.turnOn();
}

function init() {
  Shelly.setTriggerWithHoldOff(tempSensor, "temperature > 25", 300, handleHighTemp);
}