# Device properties

Device properties are the fields/values a Shelly device exposes — they describe its current state and measurements.

| **Device** | **Common properties**|
| -----------| ---------------------|
| `emeter`       | aPower, aVoltage, bPower, bVoltage, cPower, cVoltage, powerConsumption, voltage |
| `inputsReader` | o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, o2PressedLong, o2PressedOnce, o2PressedTwice, o2PressedThreeTimes, o3PressedLong, o3PressedOnce, o3PressedTwice o3PressedThreeTimes, o4PressedLong, o4PressedOnce, o4PressedTwice o4PressedThreeTimes, pressedOnce, pressedTwice, pressedThreeTimes, pressedLong |
| `light`        | brightness, off, on, color, temperature |
| `relay`        | aPower, connected, i1Connected, i1NotConnected, o1Off, o1On, 01PowerConsumption, o1PressedLong, o1PressedOnce, o1PressedTwice o1PressedThreeTimes, off, on, powerConsumption, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes |
| `relayRoller`  | direction, position |
| `sensor`       | battery, illuminance, motion, noMotion, open, closed, tilt , temperature, humidity |

```js
function init() {
  motionSensor.setCondition("motion");
  colorLight.setTriggerOnAnyChange("brightness == 50");
  airConditioner.setTriggerOnce("on");
  powerMeter.setTriggerWithHoldOff("aPower > 30", 2);
  livingroomTemperature.setRepeatedTrigger("temperature < 25");
}
```

```js
function when() {
  return (
    colorLight.brightness == 50 &&
    airConditioner.on &&
    livingroomTemperature.temperature < 25
  );
}
```

## Common properties

### Sensor

- **temperature** – current temperature reading (read-only).
- **humidity** – current humidity % (read-only).
- **illuminance** – light level (read-only, if supported).
- **motion** – motion detected / door open (read-only, model-dependent).

### Light

- **on** – light ON/OFF (read + write).
- **brightness** – dim level 0–100 (read + write, dimmers only).
- **color** – color / white temperature (read + write, bulbs only).

### Relay

- **on** – relay output state (read + write).
- **power** – watts (read-only, if power metering).

### eMeter

- **power** – instantaneous power (W) (read-only).
- **voltage** – measured voltage (V) (read-only).
