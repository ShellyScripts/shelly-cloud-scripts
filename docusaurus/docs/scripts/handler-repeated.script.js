var emeter = Shelly.getDevice("x"); // Kitchen Power

Shelly.setRepeatedTrigger(emeter, "powerConsumption > 3000", () => Shelly.sendPhoneAlertNotification("Power overload detected"));