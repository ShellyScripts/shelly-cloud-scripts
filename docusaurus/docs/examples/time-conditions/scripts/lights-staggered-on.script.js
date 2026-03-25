const params = {
  delay1: 5.0,
  delay2: 12.0,
  delay3: 23.0,
};

var light1 = Shelly.getDevice("x"); // Light 1
var light2 = Shelly.getDevice("y"); // Light 2
var light3 = Shelly.getDevice("z"); // Light 3

var condition = Shelly.checkSchedule("19:00", [1,2,3,4,5,6,7]);

if (condition) {
    light1.on = { value: true, delay: { wait: params.delay1, unit: "seconds" } };
    light2.on = { value: true, delay: { wait: params.delay2, unit: "seconds" } };
    light3.on = { value: true, delay: { wait: params.delay3, unit: "seconds" } };
}