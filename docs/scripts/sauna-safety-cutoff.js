// Whenever the sauna heater turns on (by any source — app, button, manual), arm a 60 min
// safety cutoff. Prevents the heater being left on if you fall asleep or forget.

var sauna = Shelly.getDevice("x");

function armCutoff() {
  Shelly.setTimer(3600000, () => {
    sauna.on = false;
    Shelly.sendPhoneAlertNotification("Sauna auto-off - 60 min limit reached");
  });
}

Shelly.setTriggerOnce(sauna, "on", armCutoff);
