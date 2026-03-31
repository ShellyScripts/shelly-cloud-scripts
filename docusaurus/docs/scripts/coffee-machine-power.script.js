var powerMeter = Shelly.getDevice("x"); // Power Meter

Shelly.setTriggerOnce(powerMeter, "aPower == 100");

if (powerMeter.aPower == 100) {
    Shelly.sendPhoneStandardNotification("Coffee machine is ON. Current power: " + powerMeter.aPower + " W");
}