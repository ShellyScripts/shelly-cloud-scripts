var powerMeter = Shelly.getDevice("x"); // Power Meter
var coffee = Shelly.getDevice("y");

Shelly.setRepeatedTrigger(powerMeter, "aPower == 300", () => coffee.off = true);