---
sidebar_position: 6
id: script-reference
title: Script API reference
sidebar_label: Script reference
---

## 1. Object access methods

Used for device, scene, device group and alarm initialization. These methods return references to existing elements.

- `Shelly.getDevice()` - Returns a device object by its identifier.
- `Shelly.getGroup()` - Returns a device group object.
- `Shelly.getAlarm()` - Returns an alarm object.
- `Shelly.getScene()` - Returns a scene object.
- `Virtual.getDevice()` - Returns a virtual device object.

:::note
**Virtual** is used only when the device is virtual.
:::

---

## 2. Utility checks (Triggers)

These functions evaluate conditions and return true or false. They are used inside conditional logic.

- `Shelly.checkDateTime()` - Checks whether the current date and time match the specified conditions.
- `Shelly.checkSchedule()` - Checks whether the current time matches a scheduled time on specific days.
- `Shelly.checkTimer()` - Checks whether a timer has expired or is currently active.
- `Shelly.checkSolarCondition(condition)` - Evaluates solar‑related conditions such as sunrise, sunset, or solar elevation.

---

## 3. Utility commands (Actions)

These commands perform actions such as logging or sending notifications.

- `Shelly.logActivity()` - Writes an entry to the activity log.
- `Shelly.sendAlexaNotification()` - Sends a notification to Alexa devices.
- `Shelly.sendPhoneAlertNotification()` - Sends a high‑priority alert notification to the user’s phone.
- `Shelly.sendEmailNotification()` - Sends an email notification.
- `Shelly.sendPhoneStandardNotification()` - Sends a standard push notification to the user’s phone.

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

- `device.setTriggerOnAnyChange()` - Triggers whenever the specified property changes.
- `device.setTriggerOnce()` - Triggers once when the event occurs, then automatically unregisters.
- `device.setTriggerWithHoldOff()` - Triggers on the event but prevents retriggering for the specified hold‑off period.
- `device.setRepeatedTrigger()` - Triggers repeatedly while the event condition remains true.

---
