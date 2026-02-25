---
sidebar_position: 3
id: custom-script-scene
title: Custom Script Scene - blank script
sidebar_label: Custom Script Scene
---

A Custom Script Scene is the most flexible type of automation because it gives you a completely blank script editor to build your own logic. Instead of relying on predefined templates or the UI Scene builder, this type of scene starts as pure JavaScript, allowing you to design behavior that fits your exact needs - no matter how complex, conditional, or dynamic it may be.
When you create a Custom Script Scene, an empty script with the three core functions is generated:

- **init()** – the place where you set up triggers, time windows, variables, and any initial configuration.
- **when()** – the logic. Returns true or false depending on your conditions.
- **doBlock()** – the action section, where you execute commands, control devices, run scenes, or apply group actions.

This structure gives you full control over how and when your automation behaves. It is ideal for scenarios where built‑in scenes aren't enough.

<img src="/img/script-creation/open-template-scene-modal.png" alt="Open custom scene modal" width="600" />

<!-- ![Open custom scene modal](images/open-template-scene-modal.png) -->

In the text input you write a name for the scene.

<img src="/img/script-creation/custom-scene-modal.png" alt="Custom scene modal" width="600" />

<!-- ![Custom scene modal](images/custom-scene-modal.png) -->

After you press the _Add_ button you are taken to the script editor page. The functions are empty and you have to implement your own logic.

<img src="/img/script-creation/custom-scene-script-editor.png" alt="Custom scene script editor" width="600" />
