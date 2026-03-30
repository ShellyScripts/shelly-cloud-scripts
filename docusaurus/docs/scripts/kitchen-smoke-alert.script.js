var smokeSensor = Shelly.getDevice("x"); // Smoke Kitchen
var emeter = Shelly.getDevice("y"); // Kitchen

Shelly.setTriggerOnce(smokeSensor, "smoke");

emeter.off = true;

Shelly.sendPhoneStandardNotification("Smoke detect, kitchen appliances are switched off");
Shelly.sendEmailNotification("Smoke detected, kitchen appliances are switched off!");