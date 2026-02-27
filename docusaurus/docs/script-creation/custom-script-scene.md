---
sidebar_position: 3
id: custom-script-scene
title: Write your own script
sidebar_label: From Custom Script
---

A **Custom Script Scene** iis the most advanced and flexible way to create automation. It provides a blank script in the editor, allowing you to build fully custom logic. Unlike predefined templates or the UI Scene builder, it starts as pure JavaScript, allowing you to implement behavior that is fully customized, conditional, or dynamic.

When creating a Custom Script Scene, an empty script with three core functions is generated:

- **init()** – Configure triggers, time windows, variables, and any initial setup.
- **when()** – Define the logic that determines whether the actions should execute. Returns `true` or `false` based on your conditions.
- **doBlock()** – Execute commands, control devices, trigger other scenes, or perform group actions.

This structure gives you full control over how and when your automation runs, making it ideal for scenarios where built-in scenes or templates are not sufficient.

---

To start, select the **Manual creation** tab, and set a name for your scene.

<img src="/img/script-creation/open-template-scene-modal.png" alt="Open custom scene modal" width="600" />

<img src="/img/script-creation/custom-scene-modal.png" alt="Custom scene modal" width="600" />

---

After pressing the **Add** button, you are taken to the script editor. The core functions are initially empty, and you need to implement your own logic to define the scene’s behavior.

<img src="/img/script-creation/custom-scene-script-editor.png" alt="Custom scene script editor" width="600" />

```js
function init() {}

function when() {}

function doBlock() {}
```

### Summary

This script is a temperature-threshold controller that switches the device **ON** or **OFF** when the room temperature goes outside a defined range.

#### What it does

- Runs 24/7 (Active time all day, all week).
- If temperature < 22°C -> turns the device ON.
- If temperature > 25°C -> turns the device OFF.

#### How it works

- **params** - holds the thresholds (minTemp, maxTemp) so you can change them in one place.
- **init()** - sets active time and adds repeated triggers for crossing below/above the thresholds, so the script re-evaluates automatically.
- **when()** - true only when temperature is outside the range.
- **doBlock()** applies the matching command (below min -> ON, above max -> OFF).
