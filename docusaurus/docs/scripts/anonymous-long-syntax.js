var mainDoor = Shelly.getDevice("x");

Shelly.setTriggerOnce(mainDoor, "open == true", () => {
  Shelly.sendPhoneAlertNotification("Door opened");
});