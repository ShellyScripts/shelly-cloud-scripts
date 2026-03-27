// Generated Parameters
const params = {
  powerThreshold: 200.0,
  notification: "Washing machine has been running above 200W for 20 minutes!",
};

var washingMachine = Shelly.getDevice("x"); // Emeter

Shelly.setActiveTime({ start: "00:00", duration: "1439", days: [1, 2, 3, 4, 5, 6, 7] });
Shelly.setRepeatedTrigger(washingMachine, ("powerConsumption > " + params.powerThreshold));
Shelly.checkTimer(20);

var condition = washingMachine.powerConsumption > params.powerThreshold;

if (condition) {
    if (washingMachine.powerConsumption > params.powerThreshold) {
        if (!global.highPowerCount) {
            global.highPowerCount = 0;
        }
        global.highPowerCount = global.highPowerCount + 1;
        if (global.highPowerCount >= 20) {
            Shelly.sendPhoneStandardNotification(params.notification);
            global.highPowerCount = 0;
        }
    }
}
else {
    global.highPowerCount = 0;
}