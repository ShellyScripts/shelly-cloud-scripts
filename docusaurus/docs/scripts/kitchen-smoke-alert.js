var smokeSensor = Shelly.getDevice("x"); // Smoke Kitchen
var emeter = Shelly.getDevice("y"); // Kitchen emeter

function turnOffEmeterAndSendAlert(){
    emeter.off = true;

    Shelly.sendPhoneStandardNotification("Smoke detect, kitchen appliances are switched off");
    Shelly.sendEmailNotification("Smoke detected, kitchen appliances are switched off!");
}

Shelly.setTriggerOnce(smokeSensor, "smoke", turnOffEmeterAndSendAlert);