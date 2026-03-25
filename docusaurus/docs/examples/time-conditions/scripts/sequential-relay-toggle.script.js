var relay1 = Shelly.getDevice("x"); // relay
var relay2 = Shelly.getDevice("y"); // Washing machine
var relay3 = Shelly.getDevice("z"); // Coffee machine
var relay4 = Shelly.getDevice("m"); // Humidity sensor

Shelly.setActiveTime({ start: "05:00", duration: "240", days: [1, 2, 3, 4, 5] });

var condition = Shelly.checkSchedule("08:00", [1,2,3,4,5]);

if (condition) {
    relay1.on = { value: true, delay: { wait: 0, unit: "seconds" } };
    relay2.on = { value: true, delay: { wait: 1, unit: "seconds" } };
    relay3.on = { value: true, delay: { wait: 2, unit: "seconds" } };
    relay4.on = { value: true, delay: { wait: 3, unit: "seconds" } };
    relay1.on = { value: false, delay: { wait: 4, unit: "seconds" } };
    relay2.on = { value: false, delay: { wait: 5, unit: "seconds" } };
    relay3.on = { value: false, delay: { wait: 6, unit: "seconds" } };
    relay4.on = { value: false, delay: { wait: 7, unit: "seconds" } };
}