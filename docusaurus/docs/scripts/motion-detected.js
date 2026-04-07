const params = {
    illuminanceValue: 50,
};

var light = Shelly.getDevice("x"); // Color Light
var motionSensor = Shelly.getDevice("y"); // Motion Sensor

function toggleLight() {
    if (Shelly.checkActiveTime({start: "18:00", duration: "720", days: [1, 2, 3, 4, 5, 6, 7]})) {
        if (motionSensor.noMotion) {
            light.off = true;
        } else {
            light.on = true;
        }
    }
}

Shelly.setTriggerOnce(motionSensor, "motion", toggleLight);
Shelly.setRepeatedTrigger(motionSensor, ("illuminance <" + params.illuminanceValue), toggleLight);