const params = {
  illuminanceValue: 50.0,
};

var relays = Shelly.getGroup(1);
var motionSensor = Shelly.getDevice("x"); // Motion Sensor

Shelly.setTriggerOnAnyChange(motionSensor, "motion");
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue));

var condition = motionSensor.motion && motionSensor.illuminance < params.illuminanceValue;

if (condition) {
  if (relays.off) {
    relays.on = true;
  } else if (motionSensor.noMotion) {
    relays.off = true;
  }
}
