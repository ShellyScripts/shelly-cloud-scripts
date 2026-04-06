---
sidebar_position: 6
id: washing-machine-monitor
title: Monitor washing machine and send a notification
sidebar_label: Washing machine monitor
---

Monitors if the washing machine has been consuming over 200W in the last 20 minutes and sends a notification.

```js title="washing-machine-monitor.script.js" file=../../scripts/washing-machine-monitor.script.js

```

---

A trigger is set to monitor the washing machine’s power consumption. The script is triggered every 1 minute and checks if the power consumption is above 200W for 20 minutes. If the condition is met, a phone notification is sent.

### Initialization

- `setActiveTime()` - Enables the script 24/7, Monday-Sunday.
- `setTriggerWithHoldOff("powerConsumption > threshold", 1)` - Continuously checks whether the washing machine exceeds the defined power threshold (200W).
- `checkTimer(20)` - Evaluates the condition every minute and counts up to 20 minutes.

### Condition evaluation

A global variable counter (**global.highPowerCount**) increments each minute while power stays above 200W.
If the counter reaches 20, the script sends a phone notification and resets the counter.

If power drops below the threshold at any time, the counter resets to 0, ensuring the 20‑minute timer only counts uninterrupted high‑power usage.
