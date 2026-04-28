const params = {
    windowMinutes: 60,      // How many minutes back to track door opens
    reportTime: "20:00",    
    reportDays: [1, 2, 3, 4, 5, 6, 7],
    doorName: "Front door",
};

var door = Shelly.getDevice("x");

if (global.openCounts === undefined) {
    global.openCounts = [];
    for (var i = 0; i < params.windowMinutes; i++) {
        global.openCounts.push(0);
    }
}

if (global.slotIndex === undefined) {
    global.slotIndex = 0;
}

function totalOpens() {
    var total = 0;
    for (var i = 0; i < global.openCounts.length; i++) {
        total = total + global.openCounts[i];
    }
    return total;
}

function onDoorOpened() {
    global.openCounts[global.slotIndex] = global.openCounts[global.slotIndex] + 1;
}

function advanceSlot() {
    if (global.openCounts.length !== params.windowMinutes) {
        global.openCounts = [];
        for (var i = 0; i < params.windowMinutes; i++) {
            global.openCounts.push(0);
        }
        global.slotIndex = 0;
        Shelly.sendPhoneStandardNotification(
            params.doorName + " tracking window changed to " + params.windowMinutes + " minutes. Counter reset."
        );
        return;
    }

    if (global.slotIndex === params.windowMinutes - 1) {
        for (var i = 0; i < global.openCounts.length; i++) {
            global.openCounts[i] = 0;
        }
        global.slotIndex = 0;
    } else {
        global.slotIndex = global.slotIndex + 1;
    }
}

function sendDailySummary() {
    Shelly.sendPhoneStandardNotification(
        params.doorName + " daily report: " +
        totalOpens() + " open(s) in the last " + params.windowMinutes + " minutes."
    );
}

Shelly.setTriggerOnce(door, "open", onDoorOpened);
Shelly.setTimerTrigger(1, advanceSlot);
Shelly.setScheduleTrigger(params.reportTime, params.reportDays, sendDailySummary);
