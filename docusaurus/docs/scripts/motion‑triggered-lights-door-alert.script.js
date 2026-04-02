var lights = Shelly.getDevice("x"); // Lights
var motionSensor = Shelly.getDevice("y"); // Motion Sensor
var tempSensor = Shelly.getDevice("z"); // Temperature Sensor
var ac = Shelly.getDevice("m"); // Air Conditioner
var door = Shelly.getDevice("n"); // Door
var mainDoor = Shelly.getDevice("o"); // Main Door
var coffeeMachine = Shelly.getDevice("q"); // Coffee

Shelly.setTriggerOnAnyChange(motionSensor, "motion", () => {
  if (motionSensor.motion) {
    lights.on = true;
  } else {
    lights.off = true;
  }
});

Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", () => {
  ac.on = true;
});

Shelly.setTriggerWithHoldOff(door, "open == true", 30, () => {
  Shelly.sendPhoneAlertNotification("Door opened at night");
  lights.on = true;
});

Shelly.setTriggerOnce(mainDoor, "closed == true", () => {
  lights.off = false;
  ac.off = true;
  coffeeMachine.off = true;
}); 