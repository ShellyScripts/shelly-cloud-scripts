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
| **[sensor](#sensor)** | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value                                                      |

<!-- See this **[example](https://docs.sp.infn.dev/examples-list/combined-automations/cooling-on-sunny-days)** for better understanding. -->

:::note
Because Shelly devices vary widely, the quickest way to see the exact properties of a specific device is to check its corresponding **Snippet**.
:::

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

```js
var relay = Shelly.getDevice("x");

Shelly.setTriggerOnce(relay, "o1On", handler);
```

```js
var relay = Shelly.getDevice("x");

Shelly.setTriggerOnce(relay, "o1Off", handler);
```

```js
var relay = Shelly.getDevice("x");

Shelly.setTriggerOnce(relay, "i1Connected", handler);
```

```js
var relay = Shelly.getDevice("x");

Shelly.setTriggerOnce(relay, "o1PowerConsumption == 300", handler);
```

```js
var relay = Shelly.getDevice("x");

Shelly.setTriggerOnce(relay, "o1PressedOnce", handler);
```

### Sensor

#### Door sensor

```js
var doorSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(doorSensor, "battery == 30", handler);
```

```js
var doorSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(doorSensor, "open", handler);
```

```js
var doorSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(doorSensor, "tilt != 45", handler);
```

#### Motion sensor

```js
var motionSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(motionSensor, "motion", handler);
```

```js
var motionSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(motionSensor, "noMotion", handler);
```

```js
var motionSensor = Shelly.getDevice("x");

Shelly.setTriggerOnce(motionSensor, "illuminance == 60", handler);
```

:::info
You can toggle a device state by assigning the opposite of its current value. For example:

`blind.open = !blind.open`

This flips the state every time it runs - if the blind is open, it will close; if it’s closed, it will open.
:::

## Property as a Trigger

See this **[page](https://docs.sp.infn.dev/appendix/snippets/#triggers)**.
