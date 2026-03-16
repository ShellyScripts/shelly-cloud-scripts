---
sidebar_position: 3
id: manual-scene-and-conversion
title: Converting to Script Scene
sidebar_label: Scene Conversion
---

Scenes created through the UI can be converted into Scripts when more advanced logic is needed-such as variables, loops, or additional conditional structures.

<!-- > ⚠️ **Important:** **Only Scenes created via the UI can be converted.** -->

:::info
To convert a Scene into a Script, you must start with a Manual Scene. Scenes created from templates or empty Scripts are already script-based and do not require conversion. Manual Scenes are the UI‑based, no‑code automations created through the visual editor. Only these can be converted. You can learn more about them here: **[Manual Scenes](https://docs.sp.infn.dev/appendix/manual-scene)**.
:::

---

1. Select the Scene you want to convert.

<img src="/img/script-creation/scene-before-conversion.png" alt="Select a Scene" width="250" />

2. Open the right-hand menu and press the `<>` button.  
   A conversion option will appear.

<img src="/img/script-creation/convert-scene-to-script-button.png" alt="Convert a Scene to a Script" width="600" />

When you confirm the conversion, a notification appears at the top of the screen:

<img src="/img/script-creation/confirm-scene-conversion.png" alt="Confirm Scene conversion" />
<img src="/img/script-creation/converted-scene.png" alt="Converted Scene to a Script" width="600" />

After conversion, the Scene becomes a Script where you can freely edit and extend the logic using JavaScript. Find more details here **[Custom Script](https://docs.sp.infn.dev/script-creation/custom-script-scene)**.

:::danger
Once converted, the Scene cannot be reverted back to a Regular UI Scene.
:::
