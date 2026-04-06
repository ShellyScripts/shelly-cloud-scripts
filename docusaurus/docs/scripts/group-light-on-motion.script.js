const params = {
  illuminanceValue: 50.0,
};

var relays = Shelly.getGroup(1);  // Group
var motionSensor = Shelly.getDevice("x"); // Motion Sensor

function handleGroup(){
  if (motionSensor.illuminance < params.illuminanceValue) {
      relays.on = true;
  } else {
      relays.off = true;
  }
}

Shelly.setRepeatedTrigger(motionSensor, "motion", handleGroup);