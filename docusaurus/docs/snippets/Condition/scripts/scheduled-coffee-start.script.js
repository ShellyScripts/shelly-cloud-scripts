var device = Shelly.getDevice("x"); // Coffee

if (Shelly.checkSchedule("10:00", 6, 7)) {
  device.on = true;

  Shelly.sendPhoneStandardNotification("Coffee machine is ON");
  
  device.o1On = { 
    value: false, 
    delay: { 
        wait: 90, 
        unit: "seconds" 
    } 
  };
}
