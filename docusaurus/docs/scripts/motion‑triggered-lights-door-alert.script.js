var lights = Shelly.GetDevice("x"); // Lights
var motionSensor = Shelly.GetDevice("y"); // Motion Sensor
var tempSensor = Shelly.GetDevice("z"); // Temperature Sensor
var ac = Shelly.GetDevice("m"); // Air Conditioner
var door = Shelly.GetDevice("n"); // Door
var mainDoor = Shelly.GetDevice("o"); // Main Door
var coffeeMachine = Shelly.GetDevice("q"); // Coffee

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