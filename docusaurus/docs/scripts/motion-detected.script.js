const params = {
    illuminanceValue: 50,
};

var light = Shelly.getDevice("x"); // Color Light
var motionSensor = Shelly.getDevice("y"); // Motion Sensor

function handleLight() {
    if (Shelly.checkActiveTime(start: "18:00", duration: "720", days: [1, 2, 3, 4, 5, 6, 7])) {
        if (motionSensor.motion && motionSensor.illuminance < params.illuminanceValue) {
            if (light.off) {
                light.on = true;
            } else if (motionSensor.noMotion) {
                light.off = true;
            }
        }
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", handleLight);
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), handleLight);