var rgbLight = Shelly.getDevice("x"); // Color Light

function handleRgbLight(){
  var condition = Shelly.checkSolarCondition({
    event: "sunset",
    direction: "after",
    time: "00:05",
  });

  if (condition){
    rgbLight.brightness = 100.0;
    rgbLight.brightness = { value: 50.0, delay: "210m" };
    rgbLight.on = { value: false, delay: "360m" };
  }
}

Shelly.setTriggerOnce(rgbLight, "on == true", handleRgbLight);