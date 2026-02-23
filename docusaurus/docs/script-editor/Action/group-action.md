---
sidebar_position: 3
---

# Group action:

<img src="/img/actions/script-add-group-action.png" alt="Script page add group action" width="600" />
<!-- ![Script page add group action](images/script-add-group-action.png) -->

```js
var relays = deviceFactory.getGroup(1);

function doBlock() {
  relays.turnOn();
}
```

```js
var relays = deviceFactory.getGroup(1);

function doBlock() {
  relays.turnOff();
}
```
