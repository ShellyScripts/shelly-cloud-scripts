---
sidebar_position: 3
id: manual-scene-and-conversion
title: Converting regular Scene to Script Scene
sidebar_label: Scene Conversion
---

A **Manual Scene** is the no‑code, UI‑driven way to build automations in **Shelly Smart Control**. It is designed for users who want to create logical automation flows without writing JavaScript, using guided dialogs that walk through each step of the process. You select what triggers the scene, define how the trigger should be interpreted, and specify the actions that should run when the conditions are met. The interface helps you choose devices, properties, thresholds, and actions, assembling the entire automation visually.

This approach allows users to build reliable and flexible automations quickly, while still covering most everyday smart‑home scenarios. For more information, check here [Shelly Scenes Scripting](https://docs.sp.infn.dev/Introduction/scene/#creating-scenes)

---

## Creating a Manual Scene

#### 1. Opening the Scene creation window

The process begins by selecting the `+` button in the scenes section. This opens the scene creation window and starts the configuration workflow.

<img src="/img/script-creation/open-scene-modal.png" alt="Open scene modal" width="600" />

#### 2. Defining the Trigger Condition

This step determines when the scene should activate. The user must add at least one condition that serves as the trigger logic for the automation. A condition can be based on a device state, a specific time, another scene, an alarm event, a mathematical expression, weather data, or sunrise/sunset. The scene will activate only when the defined condition becomes **true**.

<img src="/img/script-creation/add-scene.png" alt="Open scene modal" width="600" />

#### 3. Adding the Scene Actions

After defining the trigger condition, the next screen allows you to specify what the scene should do once the condition becomes true. You can choose from a list of available action types. Each action represents an operation that will be executed automatically when the scene is activated.
The available action types are:

- **Device action** - Controls a specific device (turn on/off, set value, change mode, etc.).
- **Notify action** - Sends a notification.
- **Group action** - Executes a command on a device group.
- **Scene action** - Starts or stops another scene.
- **Alarm action** - Triggers an alarm event.

#### 4. Active time configuration

This screen defines when the scene is allowed to run. Even if the trigger condition becomes **true**, the scene will only activate during the specified active time intervals. By default, a full‑day interval is created, covering every day of the week from 00:00 to 23:59.
You can adjust this interval by editing the days or the start/end times, delete it entirely, or add additional intervals.

#### 5. More options configuration

This screen provides additional controls that affect how the scene behaves after it is created. Two optional settings can be enabled or disabled depending on the intended use of the scene.

- **Enable scene** - Determines whether the scene is active. When this option is turned off, the scene will not run even if its conditions and active time are met. It can be re‑enabled manually at any time.
- **Execute the scene on save or edit** - Runs the scene immediately after saving or modifying it. This is useful for testing whether the configured actions work as expected.

#### 6. Assigning the Scene to a room

This step determines where the scene will appear in the interface and how it will be organized within the system. Choosing a room does not affect how the scene operates; it only defines its placement for easier navigation and management.

#### 7. Scene details and visual customization

This final step completes the scene setup by defining its identity and appearance. The user enters a scene name and selects an image or color that will visually represent the scene in the interface. The picture can be chosen from uploaded images, default icons, or predefined colors and gradients.
A valid name and a selected visual style are required before saving. Once these details are set, the scene can be saved and becomes available for use.

---

## Creating Conditions in a Manual Scene

A **Scene condition** defines the rule in the **when** section of a scene. It determines _if_ and _when_ the scene should run. Conditions can be based on device states, time, weather, or solar events, and can be combined using logical operators such as **AND** and **OR**.

**Common types of conditions include:**

| **Condition Type**           | **Description**                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **_Device based_**           | Runs when a specific Shelly device state/value matches a defined rule (relay ON/OFF, temperature, humidity, motion, door open, power consumption, etc.) |
| **_Time based_**             | Runs when the current time/date matches the configured rules                                                                                            |
| **_Alarm based_**            | Runs when a configured alarm is triggered                                                                                                               |
| **_Weather forecast based_** | Triggers based on forecasted weather for your location                                                                                                  |
| **_Sunrise/Sunset based_**   | Triggers according to sunrise or sunset times (automatically adjusted by season)                                                                        |

<img src="/img/script-creation/scene-add-condition.png" alt="Scene add condition" width="600" />

---

## Converting a Manual Scene to a Script

Scenes created through the UI can be converted into scripts when more advanced logic is needed-such as variables, loops, or additional conditional structures.

> ⚠️ **Important:** **Only scenes created via the UI can be converted.**  
> Scenes created from templates or empty scripts are already script-based and do not require conversion.

To convert a scene:

1. Select the scene you want to convert.

<img src="/img/script-creation/scene-before-conversion.png" alt="Select a scene" width="250" />

2. Open the right-hand menu and press the `<>` button.  
   A conversion option will appear.

<img src="/img/script-creation/convert-scene-to-script-button.png" alt="Convert a scene to a script" width="600" />

When you confirm the conversion, a notification appears at the top of the screen:

<img src="/img/script-creation/confirm-scene-conversion.png" alt="Confirm scene conversion" />
<img src="/img/script-creation/converted-scene.png" alt="Converted scene to a script" width="600" />

After conversion, the scene becomes a script where you can freely edit and extend the logic using JavaScript. Find more details here [Custom Script](https://docs.sp.infn.dev/script-creation/custom-script-scene)

**`⚠️ ONCE CONVERTED, THE SCENE CANNOT BE REVERTED BACK TO A REGULAR UI SCENE. ⚠️`**

---
