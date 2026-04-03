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

See this **[example](https://docs.sp.infn.dev/examples/combined-automations/coffee-on-motion-temp)** for better understanding.

## Property as a Trigger

See this **[page](https://docs.sp.infn.dev/script-elements/snippets/#devices)**.

<!-- <img src="/img/script-editor/script-page-add-device.png" alt="Script page add device" width="600" />

<img src="/img/device-properties/add-condition.png" alt="Add condition" width="600" /> -->
