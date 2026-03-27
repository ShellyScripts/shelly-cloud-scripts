// Generated Parameters
const params = {
  carChargedNotification: "Car is fully charged",
  carChargingNotification: "Car is currently charging",
  lowDuration: 10.0,
  highThreshold: 1000.0,
  lowThreshold: 100.0,
};

var powerMeter = Shelly.getDevice("x"); // Emeter

Shelly.setRepeatedTrigger(powerMeter, ("powerConsumption < " + params.lowThreshold));
Shelly.setRepeatedTrigger(powerMeter, ("powerConsumption > " + params.highThreshold));

var condition = powerMeter.powerConsumption < params.lowThreshold ||
                powerMeter.powerConsumption > params.highThreshold;

if (condition) {
  if (powerMeter.powerConsumption < params.lowThreshold) {
    Shelly.sendPhoneStandardNotification(params.carChargingNotification);
  } else if (powerMeter.powerConsumption > params.highThreshold) {
    Shelly.sendPhoneStandardNotification(params.carChargedNotification);
  }
}