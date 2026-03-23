var light = Shelly.getDevice("x"); // Replace "x" with your Device ID

light.setTriggerOnce("on");

Shelly.sendPhoneStandardNotification("Hello World! The light has been turned on.");