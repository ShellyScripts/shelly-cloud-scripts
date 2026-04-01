var doorSensor = Shelly.getDevice("x"); // Door Sensor

Shelly.setTriggerOnAnyChange(doorSensor, "open == true");

Shelly.sendPhoneStandardNotification("Door opened!");

if (doorSensor.tilt != 60) {
    Shelly.sendPhoneStandardNotification("Tilt changed: current value is " + doorSensor.tilt);
}
