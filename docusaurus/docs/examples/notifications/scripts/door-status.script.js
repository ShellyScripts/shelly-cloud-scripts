var doorSensor = Shelly.getDevice("x"); // Door Sensor

doorSensor.setTriggerOnAnyChange("open");

if (doorSensor.open == true || doorSensor.tilt != 60) {
  if (doorSensor.open == true) {
    Shelly.sendPhoneStandardNotification("Door opened!");
  } else {
    Shelly.sendPhoneStandardNotification(
      "Tilt changed: current value is " + doorSensor.tilt,
    );
  }
}