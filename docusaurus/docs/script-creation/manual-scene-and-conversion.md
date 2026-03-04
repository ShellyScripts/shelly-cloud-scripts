---
sidebar_position: 3
id: manual-scene-and-conversion
title: Converting regular Scene to Script Scene
sidebar_label: Scene Conversion
---

A **Manual Scene** is the no‑code, UI‑driven way to build automations in **Shelly Smart Control**. It is designed for users who want to create logical automation flows without writing JavaScript, using guided dialogs that walk through each step of the process. You select what triggers the scene, define how the trigger should be interpreted, and specify the actions that should run when the conditions are met. The interface helps you choose devices, properties, thresholds, and actions, assembling the entire automation visually.

This approach allows users to build reliable and flexible automations quickly, while still covering most everyday smart‑home scenarios. For more information, check here [Shelly Scenes Scripting](https://docs.sp.infn.dev/Introduction/scene/#creating-scenes)

<img src="/img/script-creation/open-scene-modal.png" alt="Open scene modal" width="600" />

---

## Creating Conditions in a Manual Scene

A **Scene condition** defines the rule in the **when** section of a scene. It determines _if_ and _when_ the scene should run. Conditions can be based on device states, time, weather, or solar events, and can be combined using logical operators such as **AND** and **OR**.

<img src="/img/script-creation/scene-add-condition.png" alt="Scene add condition" width="600" />

**Common types of conditions include:**

| **Condition Type**           | **Description**                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **_Device based_**           | Runs when a specific Shelly device state/value matches a defined rule (relay ON/OFF, temperature, humidity, motion, door open, power consumption, etc.) |
| **_Time based_**             | Runs when the current time/date matches the configured rules                                                                                            |
| **_Alarm based_**            | Runs when a configured alarm is triggered                                                                                                               |
| **_Weather forecast based_** | Triggers based on forecasted weather for your location                                                                                                  |
| **_Sunrise/Sunset based_**   | Triggers according to sunrise or sunset times (automatically adjusted by season)                                                                        |

---

## Converting a Manual Scene to a Script

Scenes created through the UI can be converted into scripts when more advanced logic is needed-such as variables, loops, or additional conditional structures.

> ⚠️ **Important:** **Only scenes created via the UI can be converted.**  
> Scenes created from templates or empty scripts are already script-based and do not require conversion.

To convert a scene:

1. Select the scene you want to convert.
2. Open the right-hand menu and press the `<>` button.  
   A conversion option will appear.

<img src="/img/script-creation/convert-scene-to-script-button.png" alt="Convert a scene to a script" width="600" />

When you confirm the conversion, a notification appears at the top of the screen:

<img src="/img/script-creation/confirm-scene-conversion.png" alt="Confirm scene conversion" />
<img src="/img/script-creation/converted-scene.png" alt="Converted scene to a script" width="600" />

After conversion, the scene becomes a script where you can freely edit and extend the logic using JavaScript. Find more details here [Custom Script](https://docs.sp.infn.dev/script-creation/custom-script-scene)

**`⚠️ Once converted, the scene cannot be reverted back to a regular UI scene.`**

---
