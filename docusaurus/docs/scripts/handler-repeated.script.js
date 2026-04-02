function handleHighPower() {
  sendPhoneAlertNotification("Power overload detected");
}

Shelly.setRepeatedTrigger(device, "powerConsumption > 3000", handleHighPower);