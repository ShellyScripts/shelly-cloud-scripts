  var rgbLight = Shelly.getDevice("x");

  Shelly.setSolarTrigger({
      event: "sunset",
      direction: "after",
      time: "00:05"
  }, () => {
      rgbLight.brightness = 100.0;
      rgbLight.brightness = {
          value: 50.0,
          delay: "210m"
      };
      rgbLight.on = {
          value: false,
          delay: "360m"
      };
  });