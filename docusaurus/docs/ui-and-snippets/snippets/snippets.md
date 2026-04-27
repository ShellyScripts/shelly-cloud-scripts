---
sidebar_position: 2
---

# Snippets

Snippets are predefined script elements you can quickly insert to speed up development. They provide ready‑made structures such as device references, conditions and actions, so you don’t have to write them manually. Snippets can be added using the Snippets button in the editor.

## Components

The Snippets menu provides a list of predefined script elements - such as Device, Nested Scene, Alarm, Group, Trigger, Action, Active Time and Global variable. These elements can be inserted directly into your script. They help you quickly build automation logic by adding structured components.

<img src="/img/ui-and-snippets/snippets-panel.png" alt="Script page add device" width="400" />

### Devices

The event that starts an automation running is called trigger. You can choose one of the following trigger cases:

- DeviceTrigger on any change (check).
- DeviceTrigger once with value (check).
- DeviceTrigger once with hold off (check, holdOff).
- Repeated DeviceTrigger (check).

<img src="/img/script-editor/script-page-add-device.png" alt="Script page add device" width="600" />
<img src="/img/triggers-and-conditions/add-trigger.png" alt="Add trigger" width="600" />

### Nested scenes

In the dialog you choose the scene you want to use. On the code preview you can see how it looks.

<img src="/img/script-editor/script-page-add-nested-scene.png" alt="Script page add nested scene" width="600" />

### Alarms

A dialog appears and you choose the alarm you want to use. On the code preview you can see how it looks.

<img src="/img/script-editor/script-page-add-alarm.png" alt="Script page add alarm" width="600" />

### Device groups

On this dialog you select a group. On the code preview you can see how it looks.

<img src="/img/script-editor/script-page-add-group.png" alt="Script page add group" width="600" />

### Triggers

You select the device, then you choose which property to monitor, set a comparison operator and enter the value that will be used for the condition. On the code preview you can see how it looks.

The available triggers are:

- DeviceTrigger On Any Change (device, condition, handler).
- DeviceTrigger Once With Value (device, condition, handler).
- DeviceTrigger Once With Hold Off (device, condition, holdOff, handler).
- Repeated DeviceTrigger (device, condition, handler).

<img src="/img/triggers-and-conditions/add-trigger.png" alt="Add trigger in the editor" width="600" />

### Time Triggers

Time triggers allow to define when an automation should trigger based on time‑related rules. On the code preview you can see how it looks.

The available time triggers are:

- Set Schedule Trigger (time, days, handler).
- Set Solar Trigger (params, handler).
- Set Timer Trigger (minutes, handler).
- Set DateTime Trigger (date, time, handler).

<img src="/img/triggers-and-conditions/script-page-add-time-trigger.png" alt="Script page add time trigger" width="600" />

### Solar condition

You can choose between sunrise or sunset, specify whether the trigger occurs before or after the event and set a time offset. On the code preview you can see how it looks.

<img src="/img/triggers-and-conditions/script-page-add-solar-condition.png" alt="Script page add solar condition" width="600" />

### Active time

In the dialog you select specific weekdays and define a start and end time during which a script is permitted to run. All days are enabled and the time range spans the full day, with options to adjust hours and minutes before saving the interval.

<img src="/img/script-creation/time-interval.png" alt="Active time" width="600" />

### Global variables

This dialog lets you create a global variable and choose how it will be used in the script. You select whether you want to retrieve the value, set a value or initialize it. The code preview shows how the variable will look in the generated code.

<img src="/img/global-variables/global-variable-get.png" alt="Get the global variable" width="600" />
<img src="/img/global-variables/global-variable-set.png" alt="Set the global variable" width="600" />
<img src="/img/global-variables/global-variable-new.png" alt="Create a new global variable" width="600" />

## Actions

### Device action

When the script runs actions configure how a device should behave. In the dialog a property (such as o1On) can be assigned a value, along with optional delay and timeout parameters. A code preview displays the resulting action.

:::tip
**Only relay devices support timeout.**

Lights, sensors and other device types ignore this field.
:::

<img src="/img/actions/script-add-device-action.png" alt="Script page add device action" width="600" />

### Notification action

The dialog displays the available notification types you can add to your script, allowing you to define how to be notified when the action is executed.

<img src="/img/actions/script-page-notifications.png" alt="Script page notifications" width="600" />

### Scene action

The interface displays the available operations, allowing you to enable, disable, trigger or otherwise control another scene. In this example, the scene **bedtimeLightsOff** is selected and the preview shows how the chosen action looks like.

<img src="/img/actions/script-page-add-scene-action.png" alt="Script page add scene action" width="600" />

### Device group action

In the dialog you pick a device group such as relays, lights or plugs. Then, you apply a command to all devices inside it.

<img src="/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />

### Alarm action

You can pick a specific alarm and define how the script should control it.

<img src="/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
