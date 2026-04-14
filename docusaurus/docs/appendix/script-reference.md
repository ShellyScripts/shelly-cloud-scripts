---
sidebar_position: 1
id: script-reference
title: Script API reference
sidebar_label: Script reference
---

This page provides a reference to the Shelly Script API. It explains how to access devices, create triggers, send notifications, work with scenes, alarms, groups, and manage global variables. The goal is to give you a quick and easy way to understand what each function does and how to use it in your automations.

## Reference

- **[Access methods](https://docs.sp.infn.dev/appendix/script-reference#access-methods)**
  - **[`Shelly.getDevice(id)`](https://docs.sp.infn.dev/appendix/script-reference#shellygetdeviceid)**
  - **[`Shelly.getGroup(id)`](https://docs.sp.infn.dev/appendix/script-reference#shellygetgroupid)**
  - **[`Shelly.getAlarm(id)`](https://docs.sp.infn.dev/appendix/script-reference#shellygetalarmid)**
  - **[`Shelly.getScene(id)`](https://docs.sp.infn.dev/appendix/script-reference#shellygetsceneid)**
- **[Device Triggers](https://docs.sp.infn.dev/appendix/script-reference#device-triggers)**
  - **[`Shelly.setTriggerOnAnyChange(device, condition, handler)`](https://docs.sp.infn.dev/appendix/script-reference#shellysettriggeronanychangeargs)**
  - **[`Shelly.setTriggerOnce(device, condition, handler)`](https://docs.sp.infn.dev/appendix/script-reference#shellysettriggeronceargs)**
  - **[`Shelly.setTriggerWithHoldOff(device, condition, holdOff, handler)`](https://docs.sp.infn.dev/appendix/script-reference#shellysettriggerwithholdoffargs)**
  - **[`Shelly.setRepeatedTrigger(device, condition, handler)`](https://docs.sp.infn.dev/appendix/script-reference#shellysetrepeatedtriggerargs)**
- **[Utility checks (Triggers)](https://docs.sp.infn.dev/appendix/script-reference#utility-checks-triggers)**
  - **[`Shelly.checkDateTime(dateTime)`](https://docs.sp.infn.dev/appendix/script-reference#shellycheckdatetimedatetime)**
  - **[`Shelly.checkSchedule(time, days)`](https://docs.sp.infn.dev/appendix/script-reference#shellycheckscheduletime-days)**
  - **[`Shelly.checkTimer(minutes)`](https://docs.sp.infn.dev/appendix/script-reference#shellychecktimerminutes)**
  - **[`Shelly.checkSolarCondition(event, direction, time)`](https://docs.sp.infn.dev/appendix/script-reference#shellychecksolarconditionargs)**
  - **[`Shelly.checkActiveTime(start, duration, days)`](https://docs.sp.infn.dev/appendix/script-reference#shellycheckactivetimeargs)**
- **[Utility commands (Actions)](https://docs.sp.infn.dev/appendix/script-reference#utility-commands-actions)**
  - **[`Shelly.logActivity(delay?)`](https://docs.sp.infn.dev/appendix/script-reference#shellylogactivitydelay)**
  - **[`Shelly.sendAlexaNotification(delay?)`](https://docs.sp.infn.dev/appendix/script-reference#shellysendalexanotificationdelay)**
  - **[`Shelly.sendPhoneStandardNotification(message, delay?)`](https://docs.sp.infn.dev/appendix/script-reference#shellysendphonestandardnotificationmessage-delay)**
  - **[`Shelly.sendPhoneAlertNotification(message, delay?)`](https://docs.sp.infn.dev/appendix/script-reference#shellysendphonealertnotificationmessage-delay)**
  - **[`Shelly.sendEmailNotification(message, delay?)`](https://docs.sp.infn.dev/appendix/script-reference#shellysendemailnotificationmessage-delay)**
- **[Scene commands](https://docs.sp.infn.dev/appendix/script-reference#scene-commands)**
  - **[`Scene.enable()`](https://docs.sp.infn.dev/appendix/script-reference#sceneenable)**
  - **[`Scene.disable()`](https://docs.sp.infn.dev/appendix/script-reference#scenedisable)**
  - **[`Scene.runDo()`](https://docs.sp.infn.dev/appendix/script-reference#scenerundo)**
  - **[`Scene.toggle()`](https://docs.sp.infn.dev/appendix/script-reference#scenetoggle)**
  - **[`Scene.trigger()`](https://docs.sp.infn.dev/appendix/script-reference#scenetrigger)**
  - **[`Scene.isFulfilled()`](https://docs.sp.infn.dev/appendix/script-reference#sceneisfulfilled)**
- **[Alarm commands](https://docs.sp.infn.dev/appendix/script-reference#alarm-commands)**
  - **[`Alarm.enable()`](https://docs.sp.infn.dev/appendix/script-reference#alarmenable)**
  - **[`Alarm.disable()`](https://docs.sp.infn.dev/appendix/script-reference#alarmdisable)**
  - **[`Alarm.toggle()`](https://docs.sp.infn.dev/appendix/script-reference#alarmtoggle)**
  - **[`Alarm.isFulfilled()`](https://docs.sp.infn.dev/appendix/script-reference#alarmisfulfilled)**
- **[Device Group commands](https://docs.sp.infn.dev/appendix/script-reference#device-group-commands)**
  - **[`Group.turnOn()`](https://docs.sp.infn.dev/appendix/script-reference#groupturnon)**
  - **[`Group.turnOff()`](https://docs.sp.infn.dev/appendix/script-reference#groupturnoff)**
  - **[`Group.openRoller()`](https://docs.sp.infn.dev/appendix/script-reference#groupopenroller)**
  - **[`Group.closeRoller()`](https://docs.sp.infn.dev/appendix/script-reference#groupcloseroller)**
  - **[`Group.stopRoller()`](https://docs.sp.infn.dev/appendix/script-reference#groupstoproller)**
  - **[`Group.setPositionRoller()`](https://docs.sp.infn.dev/appendix/script-reference#groupsetpositionroller)**
- **[Virtual devices](https://docs.sp.infn.dev/appendix/script-reference#virtual-devices)**
  - **[`Virtual.getDevice(id)`](https://docs.sp.infn.dev/appendix/script-reference#virtualgetdeviceid)**
- **[Global variables](https://docs.sp.infn.dev/appendix/script-reference#global-variables)**
  - **[`Global.Name`](https://docs.sp.infn.dev/appendix/script-reference#globalname)**
- **[Troubleshooting](https://docs.sp.infn.dev/appendix/script-reference#troubleshooting)**

---

## Access methods

Used for device, scene, device group and alarm initialization. These methods return references to existing elements.

### `Shelly.getDevice(id)`

Retrieves a Shelly device by its unique identifier.

- **id** - string, required - the device ID;
- Returns: Device object;

```js
var temperatureSensor = Shelly.getDevice("x");
```

### `Shelly.getGroup(id)`

Retrieves a group of devices by its numeric identifier.

- **id** - number, required - the group ID;
- Returns: Group object;

```js
var relays = Shelly.getGroup(1);
```

### `Shelly.getAlarm(id)`

Retrieves an alarm object by its identifier.

- **id** - string, required - the alarm ID;
- Returns: Alarm object;

```js
var alarm = Shelly.getAlarm("x");
```

### `Shelly.getScene(id)`

Retrieves a Shelly scene by its unique identifier.

- **id** - string, required - the scene ID;
- Returns: Scene object;

```js
var airConditionHeating = Shelly.getScene("x");
```

## Device Triggers

These methods define how a device triggers script execution. Each trigger monitors a device property and determines when the script should run. All triggers require a device object and a property name, and some accept comparison operators, or hold‑off periods.

### `Shelly.setTriggerOnAnyChange(args)`

Every time the value of the selected property changes and the condition remains valid, the script is re-run. The trigger accepts the following arguments:

- **device** - object, required. Device object returned by `Shelly.getDevice()` or `Virtual.getDevice()`;
- **device property** - string, required. The property to monitor for any change;
- **handler** - function;

```js
Shelly.setTriggerOnAnyChange(device, "illuminance < 50", handler);
Shelly.setTriggerOnAnyChange(device, "aPower == 100", handler);
```

### `Shelly.setTriggerOnce(args)`

When it reaches the desired state, the script is triggered. The trigger accepts the following arguments:

- **device** - object, required. Device object returned by `Shelly.getDevice()` or `Virtual.getDevice()`;
- **device property** - string, required;
- **handler** - function;

```js
Shelly.setTriggerOnce(device, "closed", handler);
Shelly.setTriggerOnce(device, "temperature > 30", handler);
```

### `Shelly.setTriggerWithHoldOff(args)`

When it transitions to the desired state, a timer is started during which the condition must remain valid for the set duration without changing its state. The trigger accepts the following arguments:

- **device** - object, required. Device object returned by `Shelly.getDevice()` or `Virtual.getDevice()`;
- **device condition** - string, required;
- **holdOffSeconds** - number, required. Number of seconds during which retriggering is blocked;
- **handler** - function;

```js
Shelly.setTriggerWithHoldOff(device, "powerConsumption > 1000", 20, handler);
Shelly.setTriggerWithHoldOff(device, "temperature > 25", 10, handler);
```

### `Shelly.setRepeatedTrigger(args)`

When it reaches the desired state, the script is triggered, and every minute it is checked and triggered again if the condition is still valid. The trigger accepts the following arguments:

- **device** - object, required. Device object returned by `Shelly.getDevice()` or `Virtual.getDevice()`;
- **device property** - string, required;
- **handler** - function;

```js
Shelly.setRepeatedTrigger(device, "humidity < 40", handler);
Shelly.setRepeatedTrigger(tempSensor, "temperature < 20", handler);`
```

## Utility checks (Triggers)

These functions evaluate conditions and return true or false. They are used inside conditional logic.

### `Shelly.checkDateTime(dateTime)`

Checks whether the current date and time match the specified value.

- **dateTime** - string, required. Exact date and time in the format "YYYY-MM-DD HH:mm";
- Returns: Boolean;

```js
var condition = Shelly.checkDateTime("2026-02-13 10:30");
```

### `Shelly.checkSchedule(time, days)`

Checks whether the current time matches a scheduled time on specific weekdays.

- **time** - string, required. Time of day in "HH:mm" format;
  - Example: "09:30";
- **days** - array of numbers, optional. Weekday numbers (1 - 7);
- Returns: Boolean;

```js
var condition = Shelly.checkSchedule("10:00", [5, 6, 7]);
```

### `Shelly.checkTimer(minutes)`

Checks whether a timer has expired or is currently active.

- **minutes** - int, required. Repeat interval in minutes;
- Returns: Boolean;

```js
var condition = Shelly.checkTimer(15);
```

### `Shelly.checkSolarCondition(args)`

Evaluates solar‑related conditions such as sunrise, sunset, or solar offsets.

- **args** - object, required. It contains:
  - **event** - string, required - "sunrise" or "sunset";
  - **direction** - string, required - "before" or "after";
  - **time** - string, required - offset from the solar event;
    - Format: "HH:mm";
    - Example: "00:30" (30 minutes);
- Returns: Boolean;

<!-- prettier-ignore-start -->

```js
var condition = Shelly.checkSolarCondition({
  event: "sunset",
  direction: "after",
  time: "00:30"
});
```

<!-- prettier-ignore-end -->

### `Shelly.checkActiveTime(args)`

The method returns true if the current time matches the specified time.

- **args** - object, required. It contains:
  - **start** - string, required. Time of day in "HH:mm" format;
    - Example: "22:00";
  - **duration** - string, required. Specifies for how long the active time is valid;
    - Examle: "400";
  - **days** - array of numbers, optional. List of weekdays when the active time applies.
    - Values: 1 - 7 (1 = Monday, .., 7 = Sunday)

<!-- prettier-ignore-start -->

```js
Shelly.checkActiveTime({
  start: "22:00",
  duration: "400",
  days: [1, 2, 3, 4, 5, 6, 7]
});
```

<!-- prettier-ignore-end -->

## Utility commands (Actions)

These commands perform actions such as logging or sending notifications.

### `Shelly.logActivity(delay?)`

Writes an entry to the activity log.

- **delay** - string, optional. Delay before executing the action;
  - Format: "5s" (seconds) or "2m" (minutes);
- Returns: void;

```js
Shelly.logActivity(); // no delay
Shelly.logActivity("2s"); // 2 seconds delay
Shelly.logActivity("6m"); // 6 minutes delay
```

### `Shelly.sendAlexaNotification(delay?)`

Sends a notification to Alexa‑enabled devices.

- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

```js
Shelly.sendAlexaNotification(); // no delay
Shelly.sendAlexaNotification("5s"); // 5 seconds delay
Shelly.sendAlexaNotification("1m"); // 1 minute delay
```

### `Shelly.sendPhoneStandardNotification(message, delay?)`

Sends a standard push notification to the user’s phone.

- **message** - string, required. The notification text;
- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

```js
Shelly.sendPhoneStandardNotification("My scene triggered!"); // no delay
Shelly.sendPhoneStandardNotification("My scene triggered!", "5s"); // 5 seconds delay
Shelly.sendPhoneStandardNotification("My scene triggered!", "2m"); // 2 minutes delay
```

### `Shelly.sendPhoneAlertNotification(message, delay?)`

Sends a high‑priority alert notification to the user’s phone.

- **message** - string, required. The alert text;
- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

```js
Shelly.sendPhoneAlertNotification("My scene triggered!"); // no delay
Shelly.sendPhoneAlertNotification("My scene triggered!", "10s"); // 10 seconds delay
Shelly.sendPhoneAlertNotification("My scene triggered!", "1m"); // 1 minute delay
```

### `Shelly.sendEmailNotification(message, delay?)`

Sends an email notification.

- **message** - string, required. The email body text;
- **delay** - string, optional. Delay before executing;
  - Format: "5s" or "2m";
- Returns: void;

```js
Shelly.sendEmailNotification("My scene triggered!"); // no delay
Shelly.sendEmailNotification("My scene triggered!", "20s"); // 20 seconds delay
Shelly.sendEmailNotification("My scene triggered!", "1m"); // 1 minute delay
```

## Scene commands

Commands that control scene behavior.

### `Scene.enable()`

Enables the scene.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.enable();
```

### `Scene.disable()`

Disables the scene.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.disable();
```

### `Scene.runDo()`

Executes the scene’s action block.

```js
var everyDayExtractorHood = Shelly.getScene("x");
var stove = Shelly.getDevice("y");

Shelly.setTriggerOnce(stove, "on", () => everyDayExtractorHood.runDo());
```

### `Scene.toggle()`

Toggles the scene between enabled and disabled.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.toggle();
```

### `Scene.trigger()`

Manually triggers the scene as if its conditions were fulfilled.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.trigger();
```

### `Scene.isFulfilled()`

Returns true if the scene’s trigger conditions are currently met.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

var condition = weekendCoffeeRoutine.isFulfilled();
```

## Alarm commands

### `Alarm.enable()`

Enables the alarm.

```js
var alarm = Shelly.getAlarm("x");

alarm.enable();
```

### `Alarm.disable()`

Disables the alarm.

```js
var alarm = Shelly.getAlarm("x");

alarm.disable();
```

### `Alarm.toggle()`

Toggles the alarm state.

```js
var alarm = Shelly.getAlarm("x");

alarm.toggle();
```

### `Alarm.isFulfilled()`

Returns true if the alarm’s trigger conditions are met.

```js
var alarm = Shelly.getAlarm("x");

var condition = alarm.isFulfilled();
```

## Device Group commands

Commands available for groups of devices.

### `Group.turnOn()`

Turns on all devices in the group.

```js
var lights = Shelly.getGroup(1);

lights.turnOn();
```

### `Group.turnOff()`

Turns off all devices in the group.

```js
var lights = Shelly.getGroup(1);

lights.turnOff();
```

### `Group.openRoller()`

Opens all roller devices in the group.

```js
var relayRoller = Shelly.getGroup(1);

relayRoller.openRoller();
```

### `Group.closeRoller()`

Closes all roller devices in the group.

```js
var relayRoller = Shelly.getGroup(1);

relayRoller.closeRoller();
```

### `Group.stopRoller()`

Stops all roller devices in the group.

```js
var relayRoller = Shelly.getGroup(1);

relayRoller.stopRoller();
```

### `Group.setPositionRoller()`

Sets the roller position for all devices in the group.

```js
var relayRoller = Shelly.getGroup(1);

relayRoller.setPositionRoller();
```

## Virtual devices

### `Virtual.getDevice(id)`

Retrieves a virtual device object by its virtual component group ID.

- **id** - string, required - the virtual component group ID;
  - Example: "deviceId_200";
- Returns: Virtual device object;

:::note
**Virtual** is used only when the device is virtual.
:::

```js
var homeaway = Virtual.getDevice("x_200"); // virtual device
var ac = Shelly.getDevice("y");

Shelly.setTriggerOnce(homeaway, "atHome == true", () => (ac.on = true));
```

## Global variables

Global variables allow scripts to store and share values across executions.
They persist between runs and are accessed through the **global** object.

### `Global.Name`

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

This **[page](https://docs.sp.infn.dev/appendix/troubleshooting)** provides information about possible errors that a function can return.
