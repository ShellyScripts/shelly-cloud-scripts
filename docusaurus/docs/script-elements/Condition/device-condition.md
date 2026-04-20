---
sidebar_position: 1
---

# Device properties

A device condition is a rule based on a device’s property (sensor value/state) that must be met to trigger or allow an automation to run.

| **Device**            | **Properties**                                                                                                                                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[button](#button)** | battery, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes                                                                                                                                                                                                 |
| **[emeter](#emeter)** | add-on temperature, consumed, consumption, energy consumption, power consumed, power measured, voltage, turn on/off, toggle                                                                                                                                        |
| **[light](#light)**   | brightness, choosing color, choosing temperature, color, consumed, consumption, dim, double pressed, double pushed, energy, mode, on/off, power consumed, power consumption, temperature, toggle, add-on temperature, external sensor temperature, add-on humidity |
| **[relay](#relay)**   | power, connected, off, on, pressedLong, pressedOnce, pressedTwice, pressedThreeTimes, temperature, add-on humidity, connected, consumed, consumption, toggle, illumination                                                                                         |
| **_sensor_**          | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value                                                      |

<!-- See this **[example](https://docs.sp.infn.dev/examples/combined-automations/cooling-on-sunny-days)** for better understanding. -->

### Button

```js
var button = Shelly.getDevice("x");
Shelly.setTriggerOnce(button, "battery == 30", handler);
```

```js
var button = Shelly.getDevice("x");
Shelly.setTriggerOnce(button, "o1PressedLong", handler);
```

```js
var button = Shelly.getDevice("x");
Shelly.setTriggerOnce(button, "o1PressedOnce", handler); // same for Twice and ThreeTimes
```

### Emeter

```js
var emeter = Shelly.getDevice("x");

Shelly.setTriggerOnce(emeter, "aPower < 300", handler);
```

```js
var emeter = Shelly.getDevice("x");
Shelly.setTriggerOnce(emeter, "o1On", handler);
```

```js
var emeter = Shelly.getDevice("x");
Shelly.setTriggerOnce(emeter, "powerConsumption == 100", handler);
```

### Light

```js
var light = Shelly.getDevice("x");

Shelly.setTriggerOnce(light, "on", handler);
```

```js
var light = Shelly.getDevice("x");

Shelly.setTriggerOnce(light, "off", handler);
```

```js
var light = Shelly.getDevice("x");

Shelly.setTriggerOnce(light, "brightness < 60", handler);
```

### Relay

## Property as a Trigger

See this **[page](https://docs.sp.infn.dev/ui/snippets/#triggers)**.
