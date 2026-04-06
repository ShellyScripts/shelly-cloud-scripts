const params = {
    illuminanceValue: 50.0,
};

var motionSensorStoveActivation = Shelly.getScene("x");
var motionSensor = Shelly.getDevice("y");

function handleRunScene() {
    if (Shelly.checkActiveTime({
            start: "18:00",
            duration: "720",
            days: [1, 2, 3, 4, 5, 6, 7]
        })) {
        if (motionSensor.motion && motionSensor.illuminance < params.illuminanceValue) {
            motionSensorStoveActivation.runDo();
        }
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleRunScene);
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), handleRunScene);