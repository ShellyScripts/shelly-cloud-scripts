var doorSensor = Shelly.getDevice("x"); // Door Sensor

function handleDoorStatus(){
  Shelly.sendPhoneStandardNotification("Door opened!");

  if (doorSensor.tilt != 60) {
    Shelly.sendPhoneStandardNotification("Tilt changed: current value is " + doorSensor.tilt);
  }
}

Shelly.setTriggerOnAnyChange(doorSensor, "open == true", handleDoorStatus);