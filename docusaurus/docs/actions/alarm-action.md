---
sidebar_position: 6
---

# Alarm Action

An Alarm Action an automation action that allows a Script to **enable**, **disable**, or **toggle** a predefined alarm.

It provides a simple way to integrate alarm states into your automations, making it possible to trigger alerts, activate safety routines, or synchronize alarms with other device events.

Alarm Actions are typically used when you want your automation logic to interact directly with the alarm in a fast and consistent way.

---

```js
var alarm = sceneFactory.getAlarm("x");

function doBlock() {
  alarm.enable();
}
```

```js
var alarm = sceneFactory.getAlarm("x");

function doBlock() {
  alarm.disable();
}
```

```js
var alarm = sceneFactory.getAlarm("x");

function doBlock() {
  alarm.toggle();
}
```

---

**Snippets**, one of the available options is adding an Alarm action. After choosing this action type, the interface switches to the Alarm tab, where you can pick a specific alarm and define how the script should control it. In the example shown, the motionAlarm is selected, and the preview demonstrates how enabling it is inserted into the doBlock() function.

<img src="/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
