var someSensor = Shelly.getDevice("x");

if (someSensor.battery == 20) {
    Shelly.sendPhoneStandardNotification("Low battery: Your Sensor is at " + someSensor.battery + "%");
}
