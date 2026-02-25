---
sidebar_position: 8
---

# Adding a Device Condition

Device conditions allow your automations to evaluate the current state or sensor value of a device. They are essential for building logic that reacts only when specific criteria are met - such as motion detected, temperature above a threshold, or a light being turned on.
This section explains how to add a Device Condition inside the Script Editor using the Add menu.

## What Is a Device Condition?

A device condition is a logical rule that checks the current state or measurement reported by a device.
It evaluates to true or false, depending on what the device is reporting at that moment.

## Where Device Conditions Are Used

- Scenes - as conditions that determine whether actions should run after a trigger
- Scripts - inside when() or if() expressions to control automation flow

### What a Device Condition Can Check

**Device states**

- on / off
- open / closed
- motion / no motion

**Sensor measurements**

- temperature
- humidity
- illuminance
- power
- voltage

## Accessing Device Conditions in the Script Editor

To add a device condition, you use the same Add menu used for inserting devices, actions, and other elements.

**1. Click the Add Button**

<img src="/img/virtual-devices/virtual-device-add-menu-condition.png" alt="Script editor - Add" width="auto" height="500" />

<!-- ![Script editor - Add](images/virtual-device-add-menu-condition.png) -->

This button opens a menu containing all elements you can insert into your automation logic.

**2. Select Condition**

This option opens the condition creation dialog, where you can define the rule that evaluates a device’s state or measurement.

**3. Device Condition Configuration Window**

**Condition Type**

- `Device` - a condition based on a device’s state or measurement
- `Time` - a condition based on time, schedule, or time ranges

**Choosing the Device**

Below the condition type you select your virtual device.
Virtual devices can expose different types of properties depending on how they were created. These properties behave exactly like those of physical devices when used in conditions.

**Selecting a Property**

<img src="/img/virtual-devices/add-condition-properties.png" alt="Add condition - Properties" width="600" />

<!-- ![Add condition - Properties](images/add-condition-properties.png) -->

The Properties dropdown lists all available attributes of the selected device:

- `booleanvar` - a boolean value (true/false)
- `pressedOnce` - a button press event
- `pressedTwice` - double‑press event
- `pressedThreeTimes` - triple‑press event
- `pressedLong` - long‑press event

**Watch the property as**

When creating a device condition you choose whether the selected property should act as a **Condition** or a **Trigger**.

- `Condition` - the value is checked only when another trigger fires.
- `Trigger` - the value itself causes the automation to run when it changes.

### What a Trigger is

A trigger is the event that starts an automation.
It tells Shelly Smart Control when to evaluate your logic.

- In Scenes, it is the WHEN part.
- In Scripts, triggers fire and then the system evaluates `when()`; if true, `doBlock()` runs.

#### Trigger Types

<img src="/img/virtual-devices/add-condition-trigger.png" alt="Watch property as trigger" width="600" />

<!-- ![Watch property as trigger](images/add-condition-trigger.png) -->

These are the five trigger modes available for a device property:

**1. Condition (check)**

The property is not a trigger. It is only evaluated when another trigger fires.

**2. DeviceTrigger On Any Change**

Fires every time the property changes, regardless of value.

**3. DeviceTrigger Once With Value**

Fires only when the property becomes a specific value (e.g., pressedOnce == true).

**4. DeviceTrigger Once With Hold Off**

Fires once when the property reaches a value, then waits for it to reset before firing again.

**5. Repeated DeviceTrigger**

Fires repeatedly while the property stays in a certain state (e.g., button held down).

```javascript
function init() {
  group200.setTriggerOnAnyChange("pressedOnce");
}
```

### What a Condition is

<img src="/img/virtual-devices/add-condition-condition.png" alt="Watch property as trigger" width="600" />

<!-- ![Watch property as trigger](images/add-condition-condition.png) -->

A Condition is a logical check (only if…) that must be true for an automation to run its actions.

Where Conditions Are Used:

- Scenes - after the trigger fires, conditions decide whether the scene is allowed to execute (time window, device state, thresholds)
- Scripts - conditions form the boolean logic inside when()

```javascript
function init() {
  group200.setCondition("pressedLong");
}
```
