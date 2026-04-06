  var coffee = Shelly.getDevice("x");

  Shelly.setScheduleTrigger("13:40", [3], () => {
      if (!global.everyOtherToggle) {
          global.everyOtherToggle = 0;
      }
      global.everyOtherToggle++;
      if (global.everyOtherToggle >= 2) {
          coffee.on = true;
          global.everyOtherToggle = 0;
      }
  });