// Generated Parameters
const params = {
  delay1: "3s",
  position1: 80.0,
  delay2: "10s",
  position2: 65.0,
  delay3: "18s",
  position3: 90.0,
};

var blind1 = Shelly.getDevice("x"); // Roller1
var blind2 = Shelly.getDevice("y"); // Roller2
var blind3 = Shelly.getDevice("z"); // Roller3

var condition = Shelly.checkSchedule("20:00", [1,2,3,4,5,6,7]);

if (condition) {
    blind1.position = { value: params.position1, delay: params.delay1 }; 
    blind2.position = { value: params.position2, delay: params.delay2 };
    blind3.position = { value: params.position3, delay: params.delay3 };
}