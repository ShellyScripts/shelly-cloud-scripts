// Generated Parameters
const params = {
  powerThreshold: 200.0,
  notification: "Washing machine has been running above 200W for 20 minutes!",
};

var washingMachine = Shelly.getDevice("x"); // Emeter

Shelly.setActiveTime({ start: "11:00", duration: "200", days: [5, 6, 7] });
Shelly.setTriggerWithHoldOff(washingMachine, ("powerConsumption > " + params.powerThreshold), 1);
Shelly.checkTimer(1);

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