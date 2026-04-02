const params = {
  illuminanceValue: 50.0,
};

var motionSensorStoveActivation = Shelly.getScene("x");
var motionSensor = Shelly.getDevice("y");

Shelly.setActiveTime({
  start: "18:00",
  duration: "720",
  days: [1, 2, 3, 4, 5, 6, 7],
});

function handleRunScene(){
  if (motionSensor.motion && motionSensor.illuminance < params.illuminanceValue) {
    motionSensorStoveActivation.runDo();
  }
}

Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleRunScene);
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), handleRunScene);

