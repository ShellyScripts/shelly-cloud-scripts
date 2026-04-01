---
sidebar_position: 1
---

# Device Condition

A Device Condition is a rule based on a device’s property (sensor value/state) that must be met to trigger or allow an automation to run.

| **Device**   | **Properties**                                                                                                                                                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **_button_** | battery, pressedLong, pressedOnce, pressedThreeTimes, pressedTwice                                                                                                                                                                                                 |
| **_emeter_** | add-on temperature, consumed,consumption, energy consumption, power consumed, power measured, voltage, turn on/off, toggle,                                                                                                                                        |
| **_light_**  | brightness, choosing color, choosing temperature, color, consumed, consumption, dim, double pressed, double pushed, energy, mode, on/off, power consumed, power consumption, temperature, toggle, add-on temperature, external sensor temperature, add-on humidity |
| **_relay_**  | power, connected, off, on, pressedLong, pressed once, pressed three times, pressed twice, temperature, add-on humidity, connected, consumed, consumption, toggle, illumination                                                                                     |
| **_sensor_** | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value,                                                     |

---

See this **[example](https://docs.sp.infn.dev/examples/combined-automations/coffee-on-motion-temp)** for better understanding.

---

## Property as a Trigger

Trigger is the event that starts an automation running. You can choose one of the following trigger cases:

- Condition (check).
- DeviceTrigger on any change (check).
- DeviceTrigger once with value (check).
- DeviceTrigger once with hold off (check, holdOff).
- Repeated DeviceTrigger (check).

The trigger is initialized. A variable checks whether the condition is met and returns _true/false_. Then, the condition is used in **if/else blocks**

First, you select the **Snippets**. Then, condition. In the dialog you choose the device you want to use and one of its properties. You can filter your devices by room. The selection for both is made via a drop-down list. This creates a variable with an id that corresponds to the selected device.

<img src="/img/script-editor/script-page-add-device.png" alt="Script page add device" width="600" />

<img src="/img/device-properties/add-condition.png" alt="Add condition" width="600" />

## Property as a Condition

Checks a specific device parameter and triggers an action only if it matches a rule.

```js
var bedroomTemperature = Shelly.getDevice("x"); // Coffee
```

To add a condition you select a device. After that, a property. The property is watched as a _trigger_ or a _condition_. Then a comparator (comparison operator) is used to check whether the condition meets a specified value in a certain format (in оur case is Celsius °C).

<img src="/img/conditions/script-page-add-device-condition.png" alt="Script page add device condition" width="600" />
