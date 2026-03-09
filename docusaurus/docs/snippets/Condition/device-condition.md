---
sidebar_position: 1
---

# Device condition

<!-- ![Script page add device condition](images/script-page-add-device-condition.png) -->

A device condition is a rule based on a device’s property (sensor value/state) that must be met to trigger or allow an automation to run.

| **Device**   | **Properties**                                                                                                                                                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **_button_** | battery, pressedLong, pressedOnce, pressedThreeTimes, pressedTwice                                                                                                                                                                                                 |
| **_emeter_** | add-on temperature, consumed,consumption, energy consumption, power consumed, power measured, voltage, turn on/off, toggle,                                                                                                                                        |
| **_light_**  | brightness, choosing color, choosing temperature, color, consumed, consumption, dim, double pressed, double pushed, energy, mode, on/off, power consumed, power consumption, temperature, toggle, add-on temperature, external sensor temperature, add-on humidity |
| **_relay_**  | power, connected, off, on, , pressedLong, pressed once, pressed three times, pressed twice, temperature, add-on humidity, connected, consumed, consumption, toggle, illumination                                                                                   |
| **_sensor_** | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value,                                                     |

## Property as a Trigger

Trigger is the event that starts an automation running. You can choose one of the following trigger cases:

- Condition (check).
- DeviceTrigger on any change (check).
- DeviceTrigger once with value (check).
- DeviceTrigger once with hold off (check, holdOff).
- Repeated DeviceTrigger (check).

The trigger is initialized in the _init()_ function. _when()_ checks whether the condition is met and returns _true/false_.

## Property as a Condition

Checks a specific device parameter and triggers an action only if it matches a rule.

## Example

```js
var livingroomTemperature = deviceFactory.getDevice("x"); // Livingroom Temperature
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var device = deviceFactory.getDevice("z"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
  livingroomTemperature.setTriggerOnce("temperature == 25");
}

function when() {
  return (
    motionSensor.motion &&
    motionSensor.illuminance < 5.0 &&
    livingroomTemperature.temperature == 25
  );
}

function doBlock() {
  device.off = {
    value: false,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: 2, unit: "minutes" },
  };
}
```

### Summary

When motion is detected, and it is very dark (illuminance < 5), and the living room temperature is exactly 25°C, it turns the Coffee device ON after 1 second. It also sets a timeout of 2 minutes for that delayed command (if it can’t be applied in time, it is dropped).

### How it works

- **init()** - sets one-time triggers for motion and for “temperature == 25”.
- **when()** - requires all 3 conditions to be true at once.
- **doBlock()** - uses device.off = false (so effectively ON) with delay/timeout.

<img src="/img/conditions/script-page-add-device.png" alt="Script page add device" width="600" />

<!-- ![Script page add device](images/script-page-add-device.png) -->

You can filter your devices by room. The selection for both is made via a drop-down list. This creates a variable with an id that corresponds to the selected device.

```js
var bedroomTemperature = deviceFactory.getDevice("x"); // Coffee
```

To add a condition you select a device. After that, a property. The property is watched as a _trigger_ or a _condition_. Then a comparator (comparison operator) is used to check whether the condition meets a specified value in a certain format (in оur case is Celsius °C).

<img src="/img/conditions/script-page-add-device-condition.png" alt="Script page add device condition" width="600" />
