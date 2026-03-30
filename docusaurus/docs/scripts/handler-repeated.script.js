function handleHighPower() {
  sendPhoneAlertNotification("Power overload detected");
}

function init() {
  Shelly.setRepeatedTrigger(device, "powerConsumption > 3000", handleHighPower);
}