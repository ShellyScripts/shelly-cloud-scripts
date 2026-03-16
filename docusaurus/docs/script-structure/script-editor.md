---
sidebar_position: 4
id: script-editor
title: What is a Script Editor?
sidebar_label: Script Editor
---

The **Script editor** is the workspace where Script Scenes are written, modified, and executed. It provides a clean JavaScript environment that allows you to build fully customized automation logic, extending far beyond what predefined templates or UI‑based Scenes can achieve. The editor gives you direct control over how your automation behaves, reacts to events, and interacts with devices across your Shelly ecosystem.

This screenshot shows the complete editor layout, including the code panel where the entire Script is written, edited, and executed.

<img src="/img/script-creation/converted-scene.png" alt="Script page drop-down menu" width="700"/>

---

- `Snippets` - Inserts a new object into the current Script, allowing you to reference the selected device as a variable within your Script logic. It does not create a new Script entry on the device itself. Read more about snippets **[here](https://docs.sp.infn.dev/category/script-elements)**.

<img src="/img/script-editor/script-page-drop-down.png" alt="Script page drop-down menu" width="auto" height="500"/>

---

- `Save` - Saves the current Script (including any edits you have made) so it is stored on the device or in the app. When you press the Save button, the Script is automatically validated for both syntax and logic errors. If no issues are detected, the updated version is saved successfully. Read more about errors **[here](https://docs.sp.infn.dev/script-env/troubleshooting/errors)**.

<img src="/img/script-editor/script-page-save-button.png" alt="Script page save button" width="600"/>

---

- To change the name of the Script, click inside the text field at the top of the editor. Once the field is active, delete the existing name and type the new one you want to assign. The updated name will be applied after you save the Script.

<img src="/img/script-editor/script-page-name-field.png" alt="Script page name text field" width="600"/>

---
