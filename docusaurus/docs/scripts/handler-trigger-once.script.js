var mainDoor = Shelly.getDevice("x"); // Main Door
var alarmSystem = Shelly.getAlarm("y"); // Household alarm

Shelly.setTriggerOnce(mainDoor, "closed == true", () => {
  alarmSystem.enable();
});