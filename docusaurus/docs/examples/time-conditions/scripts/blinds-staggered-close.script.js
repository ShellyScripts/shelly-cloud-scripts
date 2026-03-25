// Generated Parameters
const params = {
  delay1: 3.0,
  position1: 80.0,
  delay2: 10.0,
  position2: 65.0,
  delay3: 18.0,
  position3: 90.0,
};

var blind1 = Shelly.getDevice("x"); // Roller
var blind2 = Shelly.getDevice("y"); // Roller2
var blind3 = Shelly.getDevice("z"); // Roller3

var condition = Shelly.checkSchedule("20:00", [1,2,3,4,5,6,7]);

if (condition) {
    blind1.position = { value: params.position1, delay: { wait: params.delay1, unit: "seconds" } };
    blind2.position = { value: params.position2, delay: { wait: params.delay2, unit: "seconds" } };
    blind3.position = { value: params.position3, delay: { wait: params.delay3, unit: "seconds" } };
}