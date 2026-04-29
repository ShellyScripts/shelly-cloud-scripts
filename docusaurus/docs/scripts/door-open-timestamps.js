const params = {
    windowMinutes: 60,      // Tracking window duration in minutes
    maxOpens: 10,           // Trigger notification after this many opens
    doorName: "Front door",
};

var door = Shelly.getDevice("x");

if (global.openTimestamps === undefined) {
    global.openTimestamps = [];
}

function reset() {
    global.openTimestamps = [];
}

function formatTimestamps() {
    var result = "";
    for (var i = 0; i < global.openTimestamps.length; i++) {
        result = result + (i + 1) + ". " + global.openTimestamps[i] + "\n";
    }
    return result;
}

function onDoorOpened() {
    var now = Date.now();

    var date = new Date(now);
    global.openTimestamps.push(date.toLocaleDateString() + " " + date.toLocaleTimeString());

    if (global.openTimestamps.length >= params.maxOpens) {
        Shelly.sendPhoneStandardNotification(
            "Alert: " + params.doorName + " reached " + params.maxOpens + " opens before the " +
            params.windowMinutes + "-minute window ended:\n" +
            formatTimestamps()
        );
        reset();
    }
}

function checkWindow() {
    if (global.openTimestamps.length === 0) {
        return;
    }

    Shelly.sendPhoneStandardNotification(
        params.doorName + " was opened " + global.openTimestamps.length + " time(s) in the last " +
        params.windowMinutes + " minutes:\n" +
        formatTimestamps()
    );
    reset();
}

Shelly.setTriggerOnce(door, "open", onDoorOpened);
Shelly.setTimerTrigger(params.windowMinutes, checkWindow);
