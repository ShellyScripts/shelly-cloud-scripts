var powerMeter = Shelly.getDevice("x");
var coffee = Shelly.getDevice("y");

Shelly.setRepeatedTrigger(powerMeter, "aPower >= 300", () => coffee.off = true);