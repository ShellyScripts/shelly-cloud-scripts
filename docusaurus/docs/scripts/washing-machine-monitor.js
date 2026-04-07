// Generated Parameters
const params = {
    powerThreshold: 200.0,
    notification: "Washing machine has been running above 200W for 20 minutes!",
};

var washingMachine = Shelly.getDevice("x"); // Emeter
global.highPowerCount = 0;

function handlePowerCount() {
    if (Shelly.checkActiveTime({
            start: "11:00",
            duration: "200",
            days: [5, 6, 7]
        })) {
        global.highPowerCount = global.highPowerCount + 1;
        if (global.highPowerCount == 1) {
            Shelly.sendPhoneStandardNotification(params.notification);
            global.highPowerCount = 0;
        }
    }
}

Shelly.setTriggerWithHoldOff(washingMachine, ("powerConsumption > " + params.powerThreshold), 20, handlePowerCount);