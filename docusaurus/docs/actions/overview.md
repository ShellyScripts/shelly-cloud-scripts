# Actions

Actions are the **DO** part of an automation: they define what the system should execute after the conditions in when() are met. In the Script editor, actions are generated into the doBlock() function and are executed in the order you add them.

Actions can either set device fields (device actions) or call helper methods (scene/notification actions)

Has 3 condition types

| Action type  | Contains                                                                             |
| ------------ | ------------------------------------------------------------------------------------ |
| Device       | You choose a device and actions to apply to it (on, off)                             |
| Notification | Could be activity log or alexa notification                                          |
| Scene        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger |

![Script page add device action](images/script-add-device-action.png)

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

![Script page add scene action](images/script-page-add-scene-action.png)

```js
myTestScene.runDo();
```

Notification action:

![Script page add notification action](images/script-page-add-notification-action.png)

```js
sceneUtils.logActivity(message);
```
