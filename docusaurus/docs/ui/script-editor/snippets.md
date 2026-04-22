---
sidebar_position: 2
---

# Snippets

Snippets are predefined script elements you can quickly insert to speed up development. They provide ready‑made structures, such as device references, conditions, actions and many others. You don’t have to write them manually. Snippets can be added using the 'Snippets' button in the editor.

## Components

### Devices

To add a device from the **Snippets**, select **Device**. In the dialog you choose the device you want to use. Then, select **Trigger**.
The event that starts an automation running is called trigger. You can choose one of the following trigger cases:

- DeviceTrigger on any change (check).
- DeviceTrigger once with value (check).
- DeviceTrigger once with hold off (check, holdOff).
- Repeated DeviceTrigger (check).

<img src="/img/script-editor/script-page-add-device.png" alt="Script page add device" width="600" />
<img src="/img/triggers-and-conditions/add-trigger.png" alt="Add trigger" width="600" />

### Nested scenes

In the **Snippets** menu you select the **Nested scene** option. A dialog appears and you choose the scene you want to use.

<img src="/img/script-editor/script-page-add-nested-scene.png" alt="Script page add nested scene" width="600" />

### Alarms

From the **Snippets** select the **Alarm** option. A dialog appears and you choose the alarm you want to use.

<img src="/img/script-editor/script-page-add-alarm.png" alt="Script page add alarm" width="600" />

### Device groups

In the **Snippets** menu you select the **Group** option. On this dialog you select a group. On the code preview you can see how it looks.

<img src="/img/script-editor/script-page-add-group.png" alt="Script page add group" width="600" />

### Triggers

This screen shows the configuration of adding a trigger in the Script editor. You select the device, choose which property to monitor, set a comparison operator and enter the value that will be used for the condition. In this case, no value is set and the trigger will activate whenever the temperature changes.

<img src="/img/triggers-and-conditions/add-trigger.png" alt="Add trigger in the editor" width="600" />

This screen is used for adding a trigger through the UI. It lets you choose how a device property should be monitored and how to react when the property changes. Additional options allow you to define how the trigger behaves:

- Whether it should fire on any change.
- Only once when the condition becomes true.
- Repeatedly at fixed intervals.

You can also configure how long the condition remains valid (in minutes).

<img src="/img/triggers-and-conditions/add-trigger-ui.png" alt="Add trigger using UI" width="600" />

### Time conditions

You select **Snippets**, then **Trigger**. When the dialog appers you select the **Time** tab and a dropdown menu displays the available condition types:

- Check DateTime (dateTime).
- Check Schedule (time, days).
- Check SolarCondition (params).
- Check Timer (minutes).
- Check Active Time (params).

These options allow to define when an automation should trigger based on time‑related rules.

<img src="/img/triggers-and-conditions/script-page-add-time-condition.png" alt="Script page add time condition" width="600" />

### Solar condition

Select **Snippets**, after that **Trigger**. When the dialog appers you select the **Sunrise/Sunset** tab. You can choose between sunrise or sunset, specify whether the trigger occurs before or after the event and set a time offset.

<img src="/img/triggers-and-conditions/script-page-add-solar-condition.png" alt="Script page add solar condition" width="600" />

### Active time

You select **Snippets**, after that **Active Time**. In the dialog you select specific weekdays and define a start and end time during which a script is permitted to run. All days are enabled and the time range spans the full day, with options to adjust hours and minutes before saving the interval.

<img src="/img/script-creation/time-interval.png" alt="Active time" width="600" />

### Global variables

This dialog lets you create a global variable and choose how it will be used in the script. You select whether you want to retrieve the value, set a value or initialize it. The code preview shows how the variable will look in the generated code.

<img src="/img/global-variables/global-variable-get.png" alt="Get the global variable" width="600" />
<img src="/img/global-variables/global-variable-set.png" alt="Set the global variable" width="600" />
<img src="/img/global-variables/global-variable-new.png" alt="Create a new global variable" width="600" />

## Actions

### Device action

Choose **Snippets**, then select the **Action**. When the script runs actions configure how a device should behave. In the dialog a property (such as o1On) can be assigned a value, along with optional delay and timeout parameters. A code preview displays the resulting action.

:::tip
**Only relay devices support timeout.**

Lights, sensors and other device types ignore this field.
:::

<img src="/img/actions/script-add-device-action.png" alt="Script page add device action" width="600" />

### Notification action

You press **Snippets**, then choose the **Action** and from there select the **Notification** tab. The dialog displays the available notification types you can add to your script, allowing you to define how to be notified when the action is executed.

<img src="/img/actions/script-page-notifications.png" alt="Script page notifications" width="600" />

### Scene action

You press **Snippets**, then choose **Action** and select the **Scene** tab. The interface displays the available operations, allowing you to enable, disable, trigger or otherwise control another scene. In this example, the scene **weekendCoffeeRoutine** is selected and the preview shows how the chosen action looks like.

<img src="/img/actions/script-page-add-scene-action.png" alt="Script page add scene action" width="600" />

### Device group action

Choose **Snippets**, then **Action** and select the **Group** tab. In the dialog you pick a device group such as relays, lights or plugs. Then, you apply a command to all devices inside it.

<img src="/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />

### Alarm action

Select **Snippets**, after that **Action**. Then, switch to the **Alarm** tab, where you can pick a specific alarm and define how the script should control it.

<img src="/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
