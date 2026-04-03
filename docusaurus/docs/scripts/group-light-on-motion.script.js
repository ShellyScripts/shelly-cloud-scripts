const params = {
  illuminanceValue: 50.0,
};

var relays = Shelly.getGroup(1);  // Group
var motionSensor = Shelly.getDevice("x"); // Motion Sensor

function handleGroup(){
  if (relays.off) {
      relays.on = true;
  } else if (motionSensor.noMotion) {
      relays.off = true;
  }
}

Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), handleGroup);