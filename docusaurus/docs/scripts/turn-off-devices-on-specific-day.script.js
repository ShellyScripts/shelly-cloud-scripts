  var tv = Shelly.getDevice("x");
  var computer = Shelly.getDevice("y");

  Shelly.setDateTimeTrigger("2026-02-13", "22:30", () => {
      tv.on = false;
      computer.on = false;
      Shelly.sendPhoneStandardNotification("Devices are turned off");
  });