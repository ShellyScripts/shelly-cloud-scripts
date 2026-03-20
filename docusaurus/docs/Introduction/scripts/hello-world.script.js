var light = deviceFactory.getDevice("x"); // Replace "x" with your Device ID

function init() {
  light.setTriggerOnce("on");
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification(
    "Hello World! The light has been turned on.",
  );
}