---
sidebar_position: 4
---

# Alarm action:

<img src="/img/actions/script-add-alarm-action.png" alt="Script page add alarm action" width="600" />
<!-- ![Script page add alarm action](images/script-add-alarm-action.png) -->

```js
var alarm = sceneFactory.getAlarm("x");

function doBlock() {
  alarm.enable();
}
```
