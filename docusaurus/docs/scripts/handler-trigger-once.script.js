function handleDoorClosed() {
  alarmSystem.enable();
}

Shelly.setTriggerOnce(mainDoor, "closed == true", handleDoorClosed);