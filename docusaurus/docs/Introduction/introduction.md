---
title: "Welcome"
sidebar_position: 1
slug: /
---

# Welcome!

**Scene Scripting** enables programmable logic within automation workflows. It extends standard scene capabilities by supporting dynamic behaviors, runtime condition evaluation, device state management, and multi-device orchestration.

This documentation covers script architecture, device interaction, and implementation practices for advanced automation scenarios.

The scripting transforms the scenes from static configurations into flexible, programmable automation units that can adapt to a wide range of scenarios.

:::info
All Scene Scripts are written in **JavaScript**, allowing you to use familiar syntax and logic structures to build powerful automations.
:::

---

#### Example

The following script demonstrates the basic structure of a Scene Script.

```js title="hello-world.script.js" file=../../scripts/hello-world.script.js

```

This script controls a **Shelly smart device**.

First, it gets a device using its ID and stores it in the variable **light**. Then it sets a trigger so that an action happens only once when the light turns on. After that, it sends a standard phone notification saying **“Hello World! The light has been turned on.”**
