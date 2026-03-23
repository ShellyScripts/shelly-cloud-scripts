var motionSensorStoveActivation = sceneFactory.getScene("x");
var motionSensor = Shelly.getDevice("y");

const params = {
  illuminanceValue: 50.0,
};

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
  Shelly.setActiveTime({
    start: "18:00",
    duration: "720",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return (
    motionSensor.motion && motionSensor.illuminance < params.illuminanceValue
  );
}

function doBlock() {
  motionSensorStoveActivation.runDo();
}
