const params = {
  illuminanceValue: 50.0,
};

var lights = Shelly.getGroup(1);
var motionSensor = Shelly.getDevice("x");

function handleGroup(){
  if (motionSensor.illuminance < params.illuminanceValue) {
      lights.on = true;
  } 
}

Shelly.setTriggerOnce(motionSensor, "motion", handleGroup);