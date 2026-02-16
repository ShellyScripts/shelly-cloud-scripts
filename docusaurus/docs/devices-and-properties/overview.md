# Device properties

Device properties are the fields/values a Shelly device exposes — they describe its current state and measurements.

| **Device**              | **Properties**                                                                                                                                                                                                                          | **Conditions**                                                                                 | **Actions** |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------- |
| `powerMeter`            | aPower, aVoltage, powerConsumption, voltage                                                                                                                                                                                             | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `colorLight`            | brightness, off, on                                                                                                                                                                                                                     | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `light`                 | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, 01PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `smoke`                 | battery, noSmoke, smoke                                                                                                                                                                                                                 | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `motionSensor`          | battery, illuminance, motion, noMotion                                                                                                                                                                                                  | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `fridge`                | aPower, o1Off, o1On, o1PowerConsumption, off, on                                                                                                                                                                                        | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `button`                | battery, 01PressedLong, 01PressedOnce, 01PressedTwice, 01PressedThreeTimes, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes                                                                                                   | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `stove`                 | aPower, o1Off, o1On, o1PowerConsumption, off, on, powerConsumption                                                                                                                                                                      | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `airConditioner`        | aPower, o1Off, o1On, o1PowerConsumption, off, on, powerConsumption                                                                                                                                                                      | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |
| `livingroomTemperature` | battery, humidity, temperature                                                                                                                                                                                                          | setCondition, setTriggerOnAnyChange, setTriggerOnce, setTriggerWithHoldOff, setRepeatedTrigger | -           |

```js
function init() {
  function init() {
    const holdOff = 60; // seconds
    motionSensor.setCondition("motion == true");
    colorLight.setTriggerOnAnyChange("brightness == 50");
    airConditioner.setTriggerOnce("on == true");
    powerMeter.setTriggerWithHoldOff("power >= 30", holdOff);
    livingroomTemperature.setRepeatedTrigger("temperature < 25");
  }
}
```

```js
function when() {
  return (
    powerMeter.aPower == 20 &&
    airConditioner.o1On &&
    livingroomTemperature.temperature < 25
  );
}
```
