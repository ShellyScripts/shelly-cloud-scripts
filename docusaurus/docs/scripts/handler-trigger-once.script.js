function handleDoorClosed() {
  alarmSystem.enable();
}

function init() {
  Shelly.setTriggerOnce(mainDoor, "closed == true", handleDoorClosed);
}