const params = {
  illuminanceValue: 50.0,
};

var relays = Shelly.getGroup(1);
var motionSensor = Shelly.getDevice("x"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
}

function when() {
  return (
    motionSensor.motion && motionSensor.illuminance < params.illuminanceValue
  );
}

function doBlock() {
  if (relays.off) {
    relays.on = true;
  } else if (motionSensor.noMotion) {
    relays.off = true;
  }
}
