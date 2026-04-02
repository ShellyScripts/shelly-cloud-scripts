const params = {
  illuminanceValue: 50.0,
};

var relays = Shelly.getGroup(1);
var motionSensor = Shelly.getDevice("x"); // Motion Sensor

function handleRelays(){
  var condition = motionSensor.motion && motionSensor.illuminance < params.illuminanceValue;

  if (condition) {
    if (relays.off) {
      relays.on = true;
    } else if (motionSensor.noMotion) {
      relays.off = true;
    }
  }
}

Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleRelays);
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), handleRelays);