---
sidebar_position: 7
id: washing-machine-monitor
title: Monitor washing machine and send a notification
sidebar_label: Washing machine monitor
---

The script monitors the washing machine’s power usage and triggers only when consumption stays above 200 W for 5 minutes. During the active time window (Fridays to Sundays between 11:00 and the next 180 minutes), it counts how many times this condition occurs and sends a phone notification, up to a maximum of three times.

```js title="washing-machine-monitor.js" file=../../scripts/washing-machine-monitor.js

```
