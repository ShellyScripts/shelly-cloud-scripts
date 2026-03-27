---
sidebar_position: 7
id: script-reference
title: Script API reference
sidebar_label: Script reference
---

## 1. Object access methods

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

`Virtual.getDevice(id)` - Retrieves a virtual device object by its virtual component group ID.

- **id** - string, required - the virtual component group ID;
  - Example: "deviceId_200";
- Returns: Virtual device object;

:::note
**Virtual** is used only when the device is virtual.
:::

---

## 2. Utility checks (Triggers)

These functions evaluate conditions and return true or false. They are used inside conditional logic.

`Shelly.checkDateTime(dateTime)` - Checks whether the current date and time match the specified value.

- **dateTime** - string, required. Exact date and time in the format "YYYY-MM-DD HH:mm";
  - Example: "2024-12-25 14:30";
- Returns: Boolean;

`Shelly.checkSchedule(time, ...days)` - Checks whether the current time matches a scheduled time on specific weekdays.

- **time** - string, required. Time of day in "HH:mm" format;
  - Example: "09:30";
- **days** - int, optional, repeatable. Weekday numbers (1–7);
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

---

## 3. Utility commands (Actions)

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

---

## 4. Scene Triggers

- `scene.isFulfilled()` - Returns true if the scene’s trigger conditions are currently met.

---

## 5. Alarm Triggers

- `alarm.isFulfilled()` - Returns true if the alarm’s trigger conditions are met.

---

## 6. Scene commands

Commands that control scene behavior.

- `scene.disable()` - Disables the scene.
- `scene.enable()` - Enables the scene.
- `scene.runDo()` - Executes the scene’s action block.
- `scene.toggle()` - Toggles the scene between enabled and disabled.
- `scene.trigger()` - Manually triggers the scene as if its conditions were fulfilled.

---

## 7. Device Group commands

Commands available for groups of devices.

- `group.turnOn()` - Turns on all devices in the group.
- `group.turnOff()` - Turns off all devices in the group.
- `group.openRoller()` - Opens all roller devices in the group.
- `group.closeRoller()` - Closes all roller devices in the group.
- `group.stopRoller()` - Stops all roller devices in the group.
- `group.setPositionRoller()` - Sets the roller position for all devices in the group.

---

## 8. Alarm commands

- `alarm.enable()` - Enables the alarm.
- `alarm.disable()` - Disables the alarm.
- `alarm.toggle()` - Toggles the alarm state.

---

## 9. Device Triggers

These methods define how a device triggers script execution.

- `Shelly.setTriggerOnAnyChange()` - Triggers whenever the specified property changes.
- `Shelly.setTriggerOnce()` - Triggers once when the event occurs, then automatically unregisters.
- `Shelly.setTriggerWithHoldOff()` - Triggers on the event but prevents retriggering for the specified hold‑off period.
- `Shelly.setRepeatedTrigger()` - Triggers repeatedly while the event condition remains true.
- `Shelly.setCondition()` - Defines a logical condition that must be true for the trigger to execute.

```js
Shelly.setTriggerOnAnyChange(device, "motion");
Shelly.setTriggerOnce(device, "closed");
Shelly.setTriggerOnce(device, "temperature", ">", 30);
Shelly.setCondition(device, "noMotion");
Shelly.setCondition(device, "temperature", ">", 30);
Shelly.setRepeatedTrigger(device, "humidity", "<", 40);
Shelly.setTriggerWithHoldOff(device, "motion", 5);
Shelly.setTriggerWithHoldOff(device, "temperature", ">", 25, 10);
```

---
