# Device properties

Device properties are the fields/values a Shelly device exposes — they describe its current state and measurements.

| **Device**      | **Properties**                                                                                                                                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `emeter`        | aPower, aVoltage, powerConsumption, voltage                                                                                                                                                                                             |
| `inputs-reader` | id, name, type, invert, factory_reset, report_thr, range_map, state, percent, erros, pressedOnce, pressedTwice, pressedThreeTimes, pressedLong                                                                                          |
| `light`         | brightness, off, on, color, temperature, brightness                                                                                                                                                                                     |
| `relay`         | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, 01PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes |
| `relay-roller`  | devices, direction, position, id, type, channel, gen                                                                                                                                                                                    |
| `sensor`        | battery, illuminance, motion, noMotion                                                                                                                                                                                                  |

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
