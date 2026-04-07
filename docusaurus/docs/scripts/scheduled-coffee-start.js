  var coffee = Shelly.getDevice("x");

  Shelly.setScheduleTrigger("10:00", [6, 7], () => {
      coffee.on = true;
      Shelly.sendPhoneStandardNotification("Coffee machine is ON");
      coffee.o1On = {
          value: false,
          delay: "90s"
      };
  });