---
sidebar_position: 1
---

# Snippets

Snippets are predefined script elements you can quickly insert to speed up development. They provide ready‑made structures, such as device references, conditions, actions, and many others. You don’t have to write them manually. Snippets can be added using the 'Snippets' button in the editor.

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

This screen shows the configuration of adding a trigger in the Script editor. You select the device, choose which property to monitor, set a comparison operator, and enter the value that will be used for the condition. In this case, no value is set and the trigger will activate whenever the temperature changes.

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

Select **Snippets**, after than **Trigger**. When the dialog appers you select the **Sunrise/Sunset** tab. You can choose between sunrise or sunset, specify whether the trigger occurs before or after the event, and set a time offset.

<img src="/img/triggers-and-conditions/script-page-add-solar-condition.png" alt="Script page add solar condition" width="600" />

### Active time

You select **Snippets**, after than **Active Time**. In the dialog you select specific weekdays and define a start and end time during which a script is permitted to run. All days are enabled, and the time range spans the full day, with options to adjust hours and minutes before saving the interval.

<img src="/img/script-creation/time-interval.png" alt="Active time" width="600" />

### Global variables

This dialog lets you create a global variable and choose how it will be used in the script. You select whether you want to retrieve the value, set a value or initialize it. The code preview shows how the variable will look in the generated code.

<img src="/img/global-variables/global-variable-get.png" alt="Get the global variable" width="600" />
<img src="/img/global-variables/global-variable-set.png" alt="Set the global variable" width="600" />
<img src="/img/global-variables/global-variable-new.png" alt="Create a new global variable" width="600" />
