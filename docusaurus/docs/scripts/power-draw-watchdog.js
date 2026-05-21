// Background watchdog: every 15 min, check whole-home power draw. If it stays above
// 5 kW (e.g. forgotten oven or EV charging during peak hours), push a phone alert.

var mainMeter = Shelly.getDevice("x");

function checkConsumption() {
  if (mainMeter.totalPower > 5000) {
    Shelly.sendPhoneStandardNotification(
      "High power draw: " + mainMeter.totalPower + " W"
    );
  }
}

Shelly.setInterval(900000, checkConsumption);
