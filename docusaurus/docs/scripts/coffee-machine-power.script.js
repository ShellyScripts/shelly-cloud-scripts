var powerMeter = Shelly.getDevice("x"); // Power Meter

Shelly.setRepeatedTrigger(powerMeter, "aPower == 100", () => {
    Shelly.sendPhoneStandardNotification("Coffee machine is ON. Current power: " + powerMeter.aPower + " W");
});