---
sidebar_position: 7
id: script-reference
title: Script API reference
sidebar_label: Script reference
---

## Shelly

### Object access methods

Used for device, scene, device group and alarm initialization. These methods return references to existing elements.

`Shelly.getDevice(id)` - Retrieves a Shelly device by its unique identifier.

- **id** - string, required - the device ID;
- Returns: Device object;

`Shelly.getGroup(id)` - Retrieves a group of devices by its numeric identifier.

- **id** - number, required - the group ID;
- Returns: Group object;

`Shelly.getAlarm(id)` - Retrieves an alarm object by its identifier.

- **id** - string, required - the alarm ID;
- Returns: Alarm object;

`Shelly.getScene(id)` - Retrieves a Shelly scene by its unique identifier.

- **id** - string, required - the scene ID;
- Returns: Scene object;

### Device Triggers

These methods define how a device triggers script execution. Each trigger monitors a device property or condition and determines when the script should run. All triggers require a device object and a property name, and some accept comparison operators, values, or hold‑off periods.

`Shelly.setTriggerOnAnyChange(device, condition, handler)` - Triggers whenever the specified property changes.

- **device** - object, required. Device object returned by `Shelly.getDevice()` or `Virtual.getDevice()`;
- **condition** - string, required. The property to monitor for any change;
- **handler** - function;

```js
Shelly.setTriggerOnAnyChange(device, "motion", handler);
Shelly.setTriggerOnAnyChange(device, "aPower == 100", handler);
```

`Shelly.setTriggerOnce(device, condition, handler)` - Triggers once when the event or condition occurs, then automatically unregisters.

- **device** - object, required. The device to monitor;
- **condition** - string, required;
- **handler** - function;

```js
Shelly.setTriggerOnce(device, "closed", handler);
Shelly.setTriggerOnce(device, "temperature > 30", handler);
```

`Shelly.setTriggerWithHoldOff(device, condition, holdOff, handler)` - When it transitions to the desired state, a timer is started during which the condition must remain valid for the set duration without changing its state.

- **device** - object, required. The device to monitor;
- **condition** - string, required;
- **holdOffSeconds** - number, required. Number of seconds during which retriggering is blocked;
- **handler** - function;

```js
Shelly.setTriggerWithHoldOff(device, "motion", 5, handler);
Shelly.setTriggerWithHoldOff(device, "temperature > 25", 10, handler);
```

`Shelly.setRepeatedTrigger(device, condition, handler)` - When it reaches the desired state, the script is triggered, and every minute it is checked and triggered again if the condition is still valid.

- **device** - object, required. The device to monitor;
- **condition** - string, required;
- **handler** - function;

```js
Shelly.setRepeatedTrigger(device, "humidity < 40", handler);
Shelly.setRepeatedTrigger(tempSensor, ("temperature < " + params.minTemp), handler);`
```

### Utility checks (Triggers)

These functions evaluate conditions and return true or false. They are used inside conditional logic.

`Shelly.checkDateTime(dateTime)` - Checks whether the current date and time match the specified value.

- **dateTime** - string, required. Exact date and time in the format "YYYY-MM-DD HH:mm";
  - Example: "2024-12-25 14:30";
- Returns: Boolean;

`Shelly.checkSchedule(time, ...days)` - Checks whether the current time matches a scheduled time on specific weekdays.

- **time** - string, required. Time of day in "HH:mm" format;
  - Example: "09:30";
- **days** - int, optional, repeatable. Weekday numbers (1 - 7);
  - Example: Shelly.checkSchedule("09:30", [1, 2, 3]);
- Returns: Boolean;

`Shelly.checkTimer(minutes)` - Checks whether a timer has expired or is currently active.

- **minutes** - int, required. Repeat interval in minutes;
- Returns: Boolean;

`Shelly.checkSolarCondition(params)` - Evaluates solar‑related conditions such as sunrise, sunset, or solar offsets.

- **params** - object, required;
  - **event** - string, required - "sunrise" or "sunset";
  - **direction** - string, required - "before" or "after";
  - **time** - string, required - offset from the solar event;
    - Format: "HH:mm";
    - Example: "00:30" (30 minutes);
- Returns: Boolean;

`Shelly.checkActiveTime(params)` - The method returns true if the current time matches the specified time.

- **params** - object, required;
  - **start** - string, required. Time of day in "HH:mm" format;
    - Example: "22:00";
  - **duration** - string, required. Specifies for how long the active time is valid;
    - Examle: "400";
  - **days** - int, optional, repeatable. Weekday numbers (1 - 7);
    - Example:

```js
Shelly.checkActiveTime({
  start: "22:00",
  duration: "400",
  days: [1, 2, 3, 4, 5, 6, 7],
});
```

### Utility commands (Actions)

These commands perform actions such as logging or sending notifications.

`Shelly.logActivity(delay?)` - Writes an entry to the activity log.

- **delay** - string, optional. Delay before executing the action;
  - Format: "5s" (seconds) or "2m" (minutes);
- Returns: void;

`Shelly.sendAlexaNotification(delay?)` - Sends a notification to Alexa‑enabled devices.

- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

`Shelly.sendPhoneStandardNotification(message, delay?)` - Sends a standard push notification to the user’s phone.

- **message** - string, required. The notification text;
- **delay** - String, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

`Shelly.sendPhoneAlertNotification(message, delay?)` - Sends a high‑priority alert notification to the user’s phone.

- **message** - string, required. The alert text;
- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

`Shelly.sendEmailNotification(message, delay?)` - Sends an email notification.

- **message** - string, required. The email body text;
- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

### Active time

Defines when the scene is allowed to run. If the current time is outside the defined active window, no triggers will fire, even if their conditions are true.

`Shelly.checkActiveTime(params)` - Defines an active time window during which triggers are allowed to execute.

- **params** - object, required. Contains the active time configuration:
  - **start** - string, required. Start time in "HH:mm" format;
    - Example: "10:00";
  - **duration** - string, required. Duration in minutes (as a string);
    - Example: "120";
  - **days** - array of numbers, required. List of weekdays when the active time applies.
    - Values: 1 - 5 (1 = Monday,.., 5 = Friday)

```js
Shelly.checkActiveTime({
  start: "10:00",
  duration: "120",
  days: [1, 2, 3, 4, 5],
});
```

## Scene

### Scene commands

Commands that control scene behavior.

- `scene.disable()` - Disables the scene.
- `scene.enable()` - Enables the scene.
- `scene.runDo()` - Executes the scene’s action block.
- `scene.toggle()` - Toggles the scene between enabled and disabled.
- `scene.trigger()` - Manually triggers the scene as if its conditions were fulfilled.

### Scene Triggers

- `scene.isFulfilled()` - Returns true if the scene’s trigger conditions are currently met.

## Alarm

### Alarm commands

- `alarm.enable()` - Enables the alarm.
- `alarm.disable()` - Disables the alarm.
- `alarm.toggle()` - Toggles the alarm state.

### Alarm Triggers

- `alarm.isFulfilled()` - Returns true if the alarm’s trigger conditions are met.

## Group

### Device Group commands

Commands available for groups of devices.

- `group.turnOn()` - Turns on all devices in the group.
- `group.turnOff()` - Turns off all devices in the group.
- `group.openRoller()` - Opens all roller devices in the group.
- `group.closeRoller()` - Closes all roller devices in the group.
- `group.stopRoller()` - Stops all roller devices in the group.
- `group.setPositionRoller()` - Sets the roller position for all devices in the group.

## Virtual

`Virtual.getDevice(id)` - Retrieves a virtual device object by its virtual component group ID.

- **id** - string, required - the virtual component group ID;
  - Example: "deviceId_200";
- Returns: Virtual device object;

:::note
**Virtual** is used only when the device is virtual.
:::

## Global variables

Global variables allow scripts to store and share values across executions.
They persist between runs and are accessed through the **global** object.

**Reading a global variable** - Retrieves the current value of a global variable.

```js
global.counter;
```

If the variable does not exist, the result is undefined.

**Setting a global variable** - Assigns a new value to an existing global variable.

```js
global.counter = 9;
```

**Creating a new global variable** - A new variable is created automatically when assigned for the first time.

```js
global.myvariable = 10;
```

:::note
**There is no separate create function**

Assignment creates or updates the variable.
:::

Global variables are shared across all scenes. Values can be numbers, strings or booleans. Global variables are used for counters, state tracking, timers, or cross‑script communication.

## Troubleshooting

This **[page](https://docs.sp.infn.dev/appendix/troubleshooting/errors)** provides information about possible errors that a function can return.
