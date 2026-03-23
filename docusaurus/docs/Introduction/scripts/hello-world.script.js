var light = Shelly.getDevice("x"); // Replace "x" with your Device ID

function init() {
  light.setTriggerOnce("on");
}

function doBlock() {
  Shelly.sendPhoneStandardNotification(
    "Hello World! The light has been turned on.",
  );
}
