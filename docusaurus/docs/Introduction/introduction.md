---
title: "Welcome"
sidebar_position: 1
slug: /
---

# Welcome!

**Scene Scripting** enables programmable logic within automation workflows. It extends standard scene capabilities by supporting dynamic behaviors, runtime condition evaluation, device state management, and multi-device orchestration.

:::info
All Scene Scripts are written in **JavaScript**, allowing you to use familiar syntax and logic structures to build powerful automations.
:::

This documentation covers script architecture, device interaction, and implementation practices for advanced automation scenarios.

The scripting transforms the scenes from static configurations into flexible, programmable automation units that can adapt to a wide range of scenarios.

---

#### Example

The following script demonstrates the basic structure of a Scene Script. It triggers once when a specific device turns ON and logs a message to the console.

```javascript
var light = deviceFactory.getDevice("x"); // Replace "x" with your Device ID

function init() {
  // Register a trigger for when the light turns ON
  light.setTriggerOnce("on");
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification({
    message: "Hello World! The light has been turned on.",
    delay: 0,
    unit: "seconds",
  });
}
```

To deploy this:

1. Open the **Script Editor**.
2. Create a new **Custom Script**.
3. Map your device ID to the `light` variable.
4. **Save** and **Start** the script.
