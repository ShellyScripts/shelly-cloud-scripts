const params = {
  limitW: 2000,
};

var powerMeter = Shelly.getDevice("x"); // Power meter

Shelly.setTriggerOnce(powerMeter, ("power > " + params.limitW));

var condition = powerMeter.power > params.limitW;

if (condition){
    Shelly.sendPhoneStandardNotification("Consumption is over the limit of: " + params.limitW);
}