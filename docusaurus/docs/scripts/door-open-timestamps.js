const params = {
    windowMinutes: 60,      // Tracking window duration in minutes
    maxOpens: 10,           // Trigger notification after this many opens
    doorName: "Front door",
};

var door = Shelly.getDevice("x");

if (global.opens === undefined) global.opens = [];

function notify() {
    var msg = params.doorName + " opened " + global.opens.length + " time(s):\n" + global.opens.join("\n");
    Shelly.sendPhoneStandardNotification(msg);
    global.opens = [];
}

Shelly.setTriggerOnce(door, "open", function () {
    var d = new Date(Date.now());
    global.opens.push(d.toLocaleDateString() + " " + d.toLocaleTimeString());
    if (global.opens.length >= params.maxOpens) notify();
});

Shelly.setTimerTrigger(params.windowMinutes, function () {
    if (global.opens.length === 0) return;
    notify();
});
