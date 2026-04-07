var doorSensor = Shelly.getDevice("x"); // Door Sensor

function doorStatus(){
  Shelly.sendPhoneStandardNotification("Door opened!");

  if (doorSensor.tilt != 60) {
    Shelly.sendPhoneStandardNotification("Tilt changed: current value is " + doorSensor.tilt);
  }
}

Shelly.setTriggerOnce(doorSensor, "open == true", doorStatus);