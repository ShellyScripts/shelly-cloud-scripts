---
sidebar_position: 1
---

# Actions

Actions are the **DO** part of an automation: they define what the system should execute after the conditions in when() are met. In the Script editor, actions are generated into the doBlock() function and are executed in the order you add them.

Actions can either set device fields (device actions) or call helper methods (scene/notification actions)

**Actions have several condition types**

| Action type  | Contains                                                                                                             |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| Device       | You choose a device and actions to apply to it (on, off)                                                             |
| Notification | Could be activity log or alexa notification                                                                          |
| Scene        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger                                 |
| Group        | You use a group (multiple same-type devices combined) so one command is applied to all devices in that group at once |
| Alarm        | You set an alarm when a trigger fires (i.e., when an armed zone detects an event like motion or door/window opened)  |

## Device actions set values to variables:

<img src="/img/actions/script-add-device-action.png" alt="Script page add device action" width="600" />
<!-- ![Script page add device action](images/script-add-device-action.png) -->

```js
function doBlock() {
  fridge.on = true;
  fridge.on = {
    value: true,
    timeout: { wait: 45, unit: "seconds" },
    delay: { wait: 5, unit: "seconds" },
  };
}
```

```js
function doBlock() {
  rgbLight.on = true;
  rgbLight.on = {
    value: true,
    delay: { wait: 10, unit: "minutes" },
  };
}
```

> 💡 Only relays have timeout
