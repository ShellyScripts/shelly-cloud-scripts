var bedroomLights = Shelly.getDevice("x"); 
var livingroomLights = Shelly.getDevice("y");  

if (global.lightsBrightness === undefined) { 
    global.lightsBrightness = false;
}

Shelly.setActiveTime({start: "22:00", duration: "60", days: [1,2,3,4,5,6,7]});

function dimDown() {
  if (!global.lightsBrightness) {
    bedroomLights.brightness = 100;
    bedroomLights.on = true;
    livingroomLights.brightness = 100;
    livingroomLights.on = true;
    global.lightsBrightness = true;
    return;
  }

  var currentBrightness = bedroomLights.brightness;
  var newBrightness = currentBrightness - 10;
  if (newBrightness < 0) {
    newBrightness = 0;
  }
  bedroomLights.brightness = newBrightness;
  livingroomLights.brightness = newBrightness;

  if (newBrightness === 0) {
    global.lightsBrightness = false;
  }
}

Shelly.setTimerTrigger(6, dimDown);