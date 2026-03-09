---
sidebar_position: 4
id: script-editor
title: What is a Script Editor?
sidebar_label: Script Editor
---

The **Script editor** is the workspace where Script Scenes are written, modified, and executed. It provides a clean JavaScript environment that allows you to build fully customized automation logic, extending far beyond what predefined templates or UI‑based scenes can achieve. The editor gives you direct control over how your automation behaves, reacts to events, and interacts with devices across your Shelly ecosystem.

On this page you have 2 buttons:

<!-- ![Script page buttons](images/script-page-buttons.png) -->

- `Snippets` - Inserts a new object into the current script, allowing you to reference the selected device as a variable within your script logic. It does not create a new script entry on the device itself.
- `Save` - Saves the current script (or any edits you made) so it is stored on the device/app.

When you press the _Snippets_ button, a drop-down menu with entries appears.

<img src="/img/script-editor/script-page-drop-down.png" alt="Script page drop-down menu" width="auto" height="500"/>

<!-- ![Script page drop-down menu](images/script-page-drop-down.png) -->

The next screenshot shows the complete editor layout, including the code panel where the entire script is written, edited, and executed.

<img src="/img/script-creation/converted-scene.png" alt="Script page drop-down menu" width="600"/>

**The code contains 3 main functions:**

- `init()` - Runs once when the script is loaded or edited. It is used to initialize variables, set default states, and register triggers.
- `when()` - Declares a trigger/condition (an event or state change) that, when **true**, will execute the `doBlock()`.
- `doBlock()` - The action block - commands to execute when a `when()` condition is met.
