var ac = Shelly.getDevice("x"); // Living room air conditioner
var tempSensor = Shelly.getDevice("y"); // Living room temperature sensor

Shelly.setTriggerWithHoldOff(tempSensor, "temperature > 25", 300, () => {
    ac.turnOn()
});