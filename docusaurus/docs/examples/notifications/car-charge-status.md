---
sidebar_position: 1
id: car-charge-status
title: Car charge status
sidebar_label: Car charge status
---

<!-- prettier-ignore-start -->

```js
// Generated Parameters
const params = {
  carChargedNotification: "Car is fully charged",
  carChargingNotification: "Car is currently charging",
  lowDuration: 10.0,
  highThreshold: 1000.0,
  lowThreshold: 100.0,
};

var powerMeter = deviceFactory.getDevice("x"); // Emeter

function init() {
  powerMeter.setRepeatedTrigger("powerConsumption < " + params.lowThreshold);
  powerMeter.setRepeatedTrigger("powerConsumption > " + params.highThreshold);
}

function when() {
  return powerMeter.powerConsumption < params.lowThreshold ||
         powerMeter.powerConsumption > params.highThreshold;
}

function doBlock() {
  if (powerMeter.powerConsumption < params.lowThreshold) {
    sceneUtils.sendPhoneStandardNotification(params.carChargingNotification);
  } else if (powerMeter.powerConsumption > params.highThreshold) {
    sceneUtils.sendPhoneStandardNotification(params.carChargedNotification);
  }
}
```

<!-- prettier-ignore-end -->

---

The script automatically sends notifications based on car charging status using **power meter**. If consumption is below 100 W for 10 minutes - send notification that car started charging. If consumption rises above set consumption - send notification that car is fully charged.

- `params` - Define the messages and thresholds:
  - **lowThreshold (100 W)** - Treated as "car is charging".
  - **highThreshold (1000 W)** - Treated as "car fully charged".
  - Notification texts are reused via `params.carChargingNotification` and `params.carChargedNotification`.
- `init()` - Registers two repeated triggers, so the script is re-evaluated whenever consumption is below/above the thresholds.
- `when()` - Becomes **true** if power is outside the normal band (below low OR above high).
- `doBlock()` - Decides which notification to send based on which threshold is currently met.
