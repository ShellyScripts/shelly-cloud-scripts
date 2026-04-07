var everyDayExtractorHood = Shelly.getScene("x");
var stove = Shelly.getDevice("y");

Shelly.setTriggerOnce(stove, "on", () => everyDayExtractorHood.runDo());