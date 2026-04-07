const params = {
    powerThreshold: 200.0,
    notification: "Washing machine has been running above 200W for 5 minutes",
    maxCount: 3,
};

var washingMachine = Shelly.getDevice("x");
global.highPowerCount = 0;

function notificationForPowerConsumption() {
    if (Shelly.checkActiveTime({ start: "11:00", duration: "180", days: [5, 6, 7] })) {
        global.highPowerCount++;
        if (global.highPowerCount <= params.maxCount) {
            Shelly.sendPhoneStandardNotification(params.notification + " " + global.highPowerCount + " times");
        }
    }
}

Shelly.setTriggerWithHoldOff(washingMachine, ("powerConsumption > " + params.powerThreshold), 5, notificationForPowerConsumption);