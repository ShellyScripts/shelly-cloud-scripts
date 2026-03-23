var rgbLight = Shelly.getDevice("x"); // Color Light

var condition = Shelly.checkSolarCondition({
    event: "sunset",
    direction: "after",
    time: "00:05",
});

if (condition){
  rgbLight.brightness = 100.0;
  rgbLight.brightness = { value: 50.0, delay: { wait: 210, unit: "minutes" } };
  rgbLight.on = { value: false, delay: { wait: 360, unit: "minutes" } };
}