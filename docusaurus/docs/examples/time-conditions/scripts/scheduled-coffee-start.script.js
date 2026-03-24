var device = Shelly.getDevice("x"); // Coffee

var condition = Shelly.checkSchedule("10:00", 6, 7);

if (condition) {
  device.on = true;
  Shelly.sendPhoneStandardNotification("Coffee machine is ON");
  device.o1On = { 
    value: false, 
    delay: { wait: 90, unit: "seconds" } 
  };
}