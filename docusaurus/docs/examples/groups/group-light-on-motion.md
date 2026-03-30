---
sidebar_position: 5
id: group-light-on-motion
title: Device Group light on motion
sidebar_label: Device Group light on motion
---

<!-- prettier-ignore-start -->

```js title="group-light-on-motion.script.js" file=../.../../scripts/group-light-on-motion.script.js

```

<!-- prettier-ignore-end -->

This script is a device group motion-light automation. It controls a group based on motion and low light.

- If motion is detected AND it is dark (illuminance < 50) -> turns the relays **ON**.
- When the motion sensor reports **noMotion** -> turns the relays **OFF** (if they were on).

- **params.illuminanceValue** - The darkness threshold.
- **Initialization** - Sets triggers on motion changes and repeats evaluation while it stays dark.
- **condition** - Variable to check the condition -> (motion + dark).
- **if() block** - Sends the actual commands to the group.
