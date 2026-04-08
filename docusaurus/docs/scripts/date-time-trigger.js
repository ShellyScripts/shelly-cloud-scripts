const params = {
  date: "2026-04-08",
  hour: "23:55",
};

var tv = Shelly.getDevice("x");
var computer = Shelly.getDevice("y");

function turnOffDevices() {
  tv.on = false;
  computer.on = false;
  Shelly.sendPhoneStandardNotification("Devices are off");
}

Shelly.setDateTimeTrigger(params.date, params.hour, turnOffDevices);