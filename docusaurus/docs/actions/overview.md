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

<img src="/my-website/docs/shelly-scenes-scripting-api-docs/docusaurus/static/img/actions/script-add-device-action.png" alt="Script page add device action" width="600" />
<!-- ![Script page add device action](images/script-add-device-action.png) -->

```js
fridge.on = {
  value: true,
  timeout: { wait: 45, unit: "seconds" },
  delay: { wait: 5, unit: "seconds" },
};
```

> 💡 Only relays have timeout

While scene actions and notification actions call functions with 1 or more parameters passed to the function:

## Notification action:

<img src="/my-website/docs/shelly-scenes-scripting-api-docs/docusaurus/static/img/actions/script-page-add-notification-action.png" alt="Script page add notification action" width="600" />
<!-- ![Script page add notification action](images/script-page-add-notification-action.png) -->

```js
sceneUtils.logActivity(message);
```

## Scene action:

<img src="/my-website/docs/shelly-scenes-scripting-api-docs/docusaurus/static/img/actions/script-page-add-scene-action.png" alt="Script page add scene action" width="600" />
<!-- ![Script page add scene action](images/script-page-add-scene-action.png) -->

```js
myTestScene.runDo();
```

## Group action:

<img src="/my-website/docs/shelly-scenes-scripting-api-docs/docusaurus/static/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />
<!-- ![Script page add group action](images/script-add-group-action.png) -->

```js
var relays = deviceFactory.getGroup(1);

function doBlock() {
  relays.turnOn();
}
```

## Alarm action:

<img src="/my-website/docs/shelly-scenes-scripting-api-docs/docusaurus/static/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
<!-- ![Script page add alarm action](images/script-add-alarm-action.png) -->

```js
var alarm = sceneFactory.getAlarm("x");

function doBlock() {
  alarm.enable();
}
```
