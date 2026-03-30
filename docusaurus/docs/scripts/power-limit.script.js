const params = {
  limitW: 2000,
};

var powerMeter = Shelly.getDevice("x"); // Power meter

var condition = powerMeter.power > params.limitW;

if (condition){
    Shelly.sendPhoneStandardNotification("Consumption is over the limit of: " + params.limitW);
}