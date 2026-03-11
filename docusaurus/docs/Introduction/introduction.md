---
title: "Welcome"
sidebar_position: 1
slug: /
---

# Welcome!

This documentation provides a complete guide to **Shelly Smart Control - Scene Scripting**. It explains the architecture and structure of scripts, how they interact with devices, and how you can write your own scripts to implement advanced automation scenarios. Code examples, templates, and best practices are included to help you quickly apply scripting in real-world workflows.

All Scene scripts are written in JavaScript, allowing you to use familiar syntax and logic structures to build powerful automations.

[**Shelly**](https://www.shelly.com/) offers a wide range of smart devices to suit your specific automation needs - whether you want to control lighting, heating, or appliances.

[**Shelly Smart Control App**](https://www.shelly.com/pages/shelly-app) and [**Shelly Cloud**](https://control.shelly.cloud/) help you to control your Shelly devices remotely, to easily configure devices, manage their settings individually, and create personalized **scenes** by combining them to trigger certain actions in your home automation.

- Standard [**Scene**](./scene.md) allows you to create simple automation workflows - such as turning on lights at sunset or switching off devices when a door closes - through the UI tool or AI-based assistant.

- Scene [**Scripting**](./script.md) extends these capabilities by enabling programmable logic within your scenes. Instead of being limited to fixed triggers and actions, scripting allows you to define dynamic behaviors, evaluate runtime conditions, manage device states, and orchestrate complex workflows across multiple devices.

The scripting transforms the scenes from static configurations into flexible, programmable automation units that can adapt to a wide range of scenarios.

---

## Example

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
