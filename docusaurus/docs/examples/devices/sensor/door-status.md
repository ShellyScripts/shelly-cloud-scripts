---
sidebar_position: 4
id: door-status
title: Door status notification
sidebar_label: Door status
---

The script monitors two independent states of the door sensor:

- Whether the door is open;
- Whether the tilt angle changes from its normal value.

It registers a trigger that reacts to any change in the open property and also checks the tilt value directly. When the door opens or the tilt angle shifts, the script immediately sends a phone notification, providing an alert for door activity.

```js title="door-status.script.js" file=../../../scripts/door-status.script.js

```
