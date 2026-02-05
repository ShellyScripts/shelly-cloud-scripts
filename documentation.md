# Actions

Actions are the **DO** part of an automation: they define what the system should execute after the conditions in when() are met. In the Script editor, actions are generated into the doBlock() function and are executed in the order you add them.

Actions can either set device fields (device actions) or call helper methods (scene/notification actions)

Has 3 condition types

| Action type  | Contains                                                                             |
| ------------ | ------------------------------------------------------------------------------------ |
| Device       | You choose a device and actions to apply to it (on, off)                             |
| Notification | Could be activity log or alexa notification                                          |
| Scene        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger |

![Script page add device action](Images/script-add-device-action.png){ width=50% }

Device actions set values to variables:

```js
fridge.on = {
  value: true,
  timeout: { wait: 45, unit: "seconds" },
  delay: { wait: 5, unit: "seconds" },
};
```

> 💡 Only relays have timeout

While scene actions and notification actions call functions with 1 or more parameters passed to the function:

Scene action:

![Script page add scene action](Images/script-page-add-scene-action.png){ width=50% }

```js
myTestScene.runDo();
```

Notification action:

![Script page add notification action](Images/script-page-add-notification-action.png){ width=50% }

```js
sceneUtils.logActivity(message);
```

# Triggers and conditions

### setTriggerOnce

This is the most common setting. The action triggers only at the exact moment the condition is first met.

#### How it works

If you set a trigger for "Power > 50W," the scene fires once when the power jumps from 40W to 60W. It will not fire again as long as the power stays above 50W.

#### Reset

To trigger again, the value must first fall below the threshold and then cross it again.

#### Best for

Notifications (e.g., "Washing machine finished") or turning on a light when you enter a room.

### setTriggerOnAnyChange

This triggers the action every single time the device sends a new data update, provided the value is within your specified range.

#### How it works

If your trigger is "Temp > 25°C," and the sensor reports 25.1, then 25.2, then 25.3, the action will fire three times.

#### Best for

Synchronizing devices (e.g., keeping a Dimmer at the same brightness level as another light) or logging data to an external service.

### setRepeatedTrigger

This is a timer-based check. Once the condition is met, Shelly will re-run the action every minute.

#### How it works

If "Humidity > 70%" is met, it triggers the action now, then again in 60 seconds, then again in 120 seconds, as long as it stays above 70%.

#### Best for

Safety backups or "persistent" states (e.g., sending a reminder every minute if the garage door is still open).

### setTriggerWithHoldOff

This adds a "verification period" to your trigger. It is usually found under the "Condition is valid" time setting.

#### How it works

The condition must remain true for a specific amount of time (e.g., 30 seconds) before the action fires. If the value dips below the threshold for even a second during that window, the timer resets.

#### Best for

Preventing "false starts" (e.g., don't turn on the AC just because the temperature spiked for 5 seconds due to a nearby oven).

### setCondition

This refers to the logical requirement you've set (the "IF" statement).

#### How it works

It defines the logical rule (a boolean expression) that a trigger will evaluate, e.g. "temperature >25", "power >2000", "input == true". By itself it doesn’t schedule anything - it is the IF part. The chosen trigger type (Once, Repeatedly, On any change, Hold-off) decides when that condition causes actions to run.

#### Best for

Creating clear automation rules, thresholds, and multi-part logic (AND/OR) that you can reuse with different trigger behaviors.

# Examples

Here are some examples of scenes created using templates. Templates are easy to use and they give a working starting point.

## Auto Re-Enable Light

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnAnyChange("off");
}

function doBlock() {
  relay.off = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

### Summary

This script makes sure the “Light” relay can’t stay OFF. Whenever the relay is turned OFF, it automatically turns it back ON after 5 seconds.

### How it works

- **relay** - points the script to the relay/light device.
- **init()** - setTriggerOnAnyChange("off") makes the script react whenever the relay’s OFF state changes (it gets switched off).
- **doBlock()** - sets relay.off = false with a 5-second delay, which effectively means “turn it ON after 5 seconds”.

## Тurn on the kitchen light and coffee machine

Automatically turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

```js
// Generated Parameters
const params = {};

var kitchenLight = deviceFactory.getDevice("x"); // Light
var coffeeMachine = deviceFactory.getDevice("y"); // Coffee

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return sceneUtils.checkSchedule("07:00", [1, 2, 3, 4, 5]);
}

function doBlock() {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
```

### Summary

Every Monday–Friday at 07:00 AM, it turns Kitchen Light = ON and Coffee Machine = ON.

### How it works

- **deviceFactory.getDevice()** - creates references to your two target devices (you must replace with real IDs).
- **init()** - sets the automation _Active time_ to the whole day - 1439 minutes (00:00 - 23:59) and all days (Monday - Sunday).
- **when()** - returns _true_ when the schedule matches 07:00 AM on workdays (Monday-Friday).
- **doBlock()** - runs if _when()_ is true; turns ON both devices.

## Turn off lights and AC when the door is closed

Turns off house lights and AC automatically when the main door is closed.

```js
// Generated Parameters
const params = {};

var mainDoor = deviceFactory.getDevice("x"); // Stove
var houseLights = deviceFactory.getDevice("y"); // Color Light
var ac = deviceFactory.getDevice("z"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return houseLights.on || ac.on;
}

function doBlock() {
  houseLights.off = true;
  ac.off = true;
}
```

### Summary

A trigger is set when the door is closed. This turns OFF the house lights and the ac. The script is active from 00:00 to 23:59, Monday-Sunday

### How it works

- **init()**:
  - _setTriggerOnce("closed")_ - runs the automation once each time the door reports “closed”
  - _setActiveTime_ - enables it 00:00–23:59 (1439 minutes), Monday-Sunday
- _when()_ - only proceeds if either lights or ac are currently ON (avoids pointless actions).
- _doBlock()_ - forces both devices to OFF.

## Turn the light on when motion is detected

Automatically turns the light on when motion is detected in low light conditions and turns it off when no motion is detected.

```js
// Generated Parameters
const params = {
  illuminanceValue: 50,
};

var light = deviceFactory.getDevice("x"); // Color Light
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
  sceneUtils.setActiveTime({
    start: "18:00",
    duration: "720",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return (
    motionSensor.motion && motionSensor.illuminance < params.illuminanceValue
  );
}

function doBlock() {
  if (light.off) {
    light.on = true;
  } else if (motionSensor.noMotion) {
    light.off = true;
  }
}
```

### Summary

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 -> turns the light ON. When the sensor reports noMotion -> turns the light OFF.

### How it works

- **params.illuminanceValue** sets the darkness threshold (50).
- **init()**:
  - _setTriggerOnAnyChange("motion")_ reacts to motion state changes
  - _setRepeatedTrigger("illuminance < 50")_ keeps triggering while it is dark
  - _setActiveTime_ limits execution to 18:00–06:00 daily
- **when()** - returns the result from:
  - motion == true AND illuminance < 50
- **doBlock()** - turns ON if currently off; otherwise, if noMotion, turns OFF.

## Turn on/off AC

Automatically turns AC on/off based on room temperature.

```js
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Air conditioner
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    tempSensor.temperature < params.minTemp ||
    tempSensor.temperature > params.maxTemp
  );
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

### Summary

Works from 00:00 to 23:59, all days.

- If room temperature < 22°C -> sets AC ON.
- If room temperature > 25°C -> sets AC OFF.

### How it works

- **params** - defines thresholds:
  - minTemp=22
  - maxTemp=25
- **init()** - enables _Active time_ and sets repeated triggers whenever temperature goes below/above the limits, so the automation re-evaluates automatically.
- **when()** - returns true if temp is outside the limits (below min OR above max).
- **doBlock()** - applies the action depending on which limit was crossed.

# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

("The script you provided is invalid.") - Script can’t be parsed/compiled (syntax/structure error). It won’t start.

```javascript
if (temp > 25   // closing bracket is missing
{
  ac.on = true;
}
```

("A required device with id '${deviceId}' is missing.") - A referenced deviceId isn’t found/paired/accessible; automation can’t bind to it.

```javascript
deviceFactory.getDevice("BAD_ID_123");
```

("Device command '${deviceName}.${field}' is invalid.") - You tried to write a non-existent/unsupported field (e.g., deviceName.field).

```javascript
ac.power = 1; // trying to command a field that doesn’t exist
```

("Device check '${deviceName}.${field}' is invalid.") - You tried to read/check a non-existent/unsupported field in when().

```javascript
return tempSensor.tempC > 25; // field name wrong; should be temperature
```

("Field '${deviceName}.${field}' is read-only and cannot be used in a command.") - Field is status-only; can’t be assigned (command).

```javascript
ac.temperature = 23; // status field, not commandable
```

("Field '${deviceName}.${field}' is write-only and cannot be used in a check.") - Field can be set but not read back; can’t be used in conditions.

_Checking a command field in when() instead of using a trigger/event._

("Type mismatch for assignment '${deviceName}.${field}': expected ${expectedType} but got ${actualType}.") - Wrong data type assigned (e.g., string instead of boolean/number).

```javascript
ac.on = "true"; // string - expected boolean
```

("Utility command '${method}' does not exist.") - Utility method name doesn’t exist (typo/unsupported).

```javascript
sceneUtils.setActiveTimes(...)  // typo; method name wrong; should be setActiveTime
```

("DeviceTrigger declaration '${deviceName}.${method}' does not exist.") - Trigger method in init() is invalid/unknown.

```javascript
tempSensor.setTriggerOnce("temperature > 25"); // method not supported on that object
```

("Invalid check '${field}' in trigger declaration '${deviceName}.${method}'.") - Trigger references an invalid field for that trigger type.

```javascript
tempSensor.setRepeatedTrigger("on == true"); // temp sensor has no “on”
```

("Scene device commands exceed the max limit: ${commands}/${limit}") - You exceeded the max allowed device commands in one scene/script.

_One scene sets On/Off/brightness for too many devices (e.g., 60+) in one run._

("Error during js run: ") - Runtime error while executing (undefined, null, exception). Script stops/fails.

```javascript
return tempSensor.temperature.toFixed(1) > 25; // when temperature is null -> exception
```

("Failed to convert scene") - Scene -> script conversion couldn’t map something unsupported.

_Scene uses UI-only features (some notifications/solar logic) that can’t map to script._

("DeviceTrigger set in init is different from when block") - Trigger configured in init() doesn’t match logic expected in when().

init() triggers

```javascript
temperature > 25;
```

but when() checks

```javascript
humidity > 70;
```

("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them."); - Sunrise/sunset (solar) conditions require Premium.

_Adding a Solar condition on a non-Premium account._

# Scripting execution environment

## Overview

The scripting functionality in Shelly Control operates within a fully isolated cloud‑based JavaScript Sandbox environment. Scripts are never executed on the physical devices themselves. Instead, the platform provides the script with a complete snapshot of the current state of all devices. After processing this data, the script produces an output file containing a list of commands that must be executed. Once the script finishes running, these commands are delivered to the respective devices by the system.
This model ensures predictable behavior, strict isolation, and a secure execution flow that prevents scripts from directly interacting with devices or the underlying infrastructure during runtime.

## Execution Model

The execution process follows a controlled and deterministic sequence:

- The platform collects the current state of all devices and provides it to the script as input.
- The script runs in the cloud Sandbox and processes the provided state data.
- The script generates a structured set of commands based on its logic.
- After execution completes, the system sends the generated commands to the devices.
- At no point during execution does the script have direct access to devices or device APIs.

Scripts do not run on devices, cannot query devices during execution, and cannot modify device state directly. All device interactions occur only after the script has completed and the command file has been processed by the platform.

## Sandbox Environment

All scripts execute inside a strictly controlled Sandbox designed to ensure security, stability, and resource fairness. The Sandbox isolates scripts from the underlying system and enforces a set of restrictions that limit what a script can access or perform.

### Environment Restrictions

The following limitations apply to all scripts:

- **No filesystem access**
  Scripts cannot read, write, or modify files in any form.

- **No network access**
  Scripts cannot send HTTP requests, open sockets, or communicate with external services.

- **No access to external processes**
  Scripts cannot manage or interact with system processes or threads.

- **No direct device access**
  Scripts cannot communicate with devices during execution. All device interactions occur only through the generated command file after execution ends.

- **Resource usage limits**
  The Sandbox enforces strict limits on CPU time, memory consumption, and execution behavior.
  These restrictions ensure that scripts remain deterministic, safe, and isolated from the system and external environment.

- **No dynamic code loading**
  Scripts cannot load, import, evaluate, or generate executable code at runtime. Features such as _import{}_ or any mechanism that introduces new code during execution are strictly prohibited to ensure secure behavior.

### Automatic Termination Conditions

To maintain system stability and prevent mistreatment, the Sandbox continuously monitors script behavior. A script will be automatically terminated if it violates any of the enforced limits:

- **Execution Time Limit**
  If a script exceeds the maximum allowed execution time (100 ms) - for example, due to an infinite loop or excessively long computation - the Sandbox immediately stops its execution.

- **Memory Usage Limit**
  If a script allocates more memory than the permitted threshold, the Sandbox terminates it to prevent resource exhaustion.

- **Infinite Loops and Infinite Recursion**
  Scripts that enter infinite loops or infinite recursive calls are automatically detected and terminated once they exceed the execution time or recursion depth limits.

- **Uncontrolled or Excessive Resource Consumption**
  If a script behaves unpredictably, attempts to consume more CPU or memory, or otherwise exceeds safe operational boundaries, the Sandbox forcibly terminates it.

- **Script Disabling**
  If a script fails only once, violates Sandbox restrictions, or behaves in a way that threatens system stability, the platform may automatically disable it. A disabled script will not run again until manually re‑enabled by the user. This mechanism prevents problematic scripts from repeatedly causing failures or consuming resources.

### Controlled Execution Environment

The scripting engine is designed to ensure that all scripts run in a predictable, isolated, and secure environment. The Sandbox enforces strict boundaries around what scripts can do, how long they can run, and how many resources they can consume. This guarantees that user‑defined logic cannot interfere with system operations, device performance, or platform stability.

#

#
