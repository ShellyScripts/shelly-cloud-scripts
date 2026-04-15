const params = {
  date: "2026-04-08",
  time: "23:55",
};

var tv = Shelly.getDevice("x");
var computer = Shelly.getDevice("y");

function turnOffDevices() {
  tv.on = false;
  computer.on = false;
  Shelly.sendPhoneStandardNotification("Devices are off");
}

Shelly.setDateTimeTrigger(params.date, params.time, turnOffDevices);