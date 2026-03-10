---
sidebar_position: 3
id: manual-scene-and-conversion
title: Converting to Script Scene
sidebar_label: Scene Conversion
---

A **Manual Scene** is the no‑code, UI‑driven way to build automations in **Shelly Smart Control**. It is designed for users who want to create logical automation flows without writing JavaScript, using guided dialogs that walk through each step of the process. You select what triggers the Scene, define how the trigger should be interpreted, and specify the actions that should run when the conditions are met. The interface helps you choose devices, properties, thresholds, and actions, assembling the entire automation visually.

This approach allows users to build reliable and flexible automations quickly, while still covering most everyday smart‑home scenarios. For more information, check here [Shelly Scenes Scripting](https://docs.sp.infn.dev/Introduction/Scene/#creating-Scenes)

---

## Creating a Manual Scene

#### 1. Opening the Scene creation window

The process begins by selecting the `+` button in the Scenes section. This opens the Scene creation window and starts the configuration workflow.

<img src="/img/script-creation/open-scene-modal.png" alt="Open Scene modal" width="600" />

#### 2. Defining the Trigger Condition

This step determines when the Scene should activate. The user must add at least one condition that serves as the trigger logic for the automation. A condition can be based on a device state, a specific time, another Scene, an alarm event, a mathematical expression, weather data, or sunrise/sunset. The Scene will activate only when the defined condition becomes **true**.

<img src="/img/script-creation/add-Scene.png" alt="Open Scene modal" width="600" />

#### 3. Adding the Scene Actions

After defining the trigger condition, the next screen allows you to specify what the Scene should do once the condition becomes true. You can choose from a list of available action types. Each action represents an operation that will be executed automatically when the Scene is activated.
The available action types are:

- **Device Action** - Controls a specific device (turn on/off, set value, change mode, etc.).
- **Notify Action** - Sends a notification.
- **Group Action** - Executes a command on a device group.
- **Scene Action** - Starts or stops another Scene.
- **Alarm Action** - Triggers an alarm event.

#### 4. Active time configuration

This screen defines when the Scene is allowed to run. Even if the trigger condition becomes **true**, the Scene will only activate during the specified active time intervals. By default, a full‑day interval is created, covering every day of the week from 00:00 to 23:59.
You can adjust this interval by editing the days or the start/end times, delete it entirely, or add additional intervals.

#### 5. More options configuration

This screen provides additional controls that affect how the Scene behaves after it is created. Two optional settings can be enabled or disabled depending on the intended use of the Scene.

- **Enable Scene** - Determines whether the Scene is active. When this option is turned off, the Scene will not run even if its conditions and active time are met. It can be re‑enabled manually at any time.
- **Execute the Scene on save or edit** - Runs the Scene immediately after saving or modifying it. This is useful for testing whether the configured actions work as expected.

#### 6. Assigning the Scene to a room

This step determines where the Scene will appear in the interface and how it will be organized within the system. Choosing a room does not affect how the Scene operates; it only defines its placement for easier navigation and management.

#### 7. Scene details and visual customization

This final step completes the Scene setup by defining its identity and appearance. The user enters a Scene name and selects an image or color that will visually represent the Scene in the interface. The picture can be chosen from uploaded images, default icons, or predefined colors and gradients.
A valid name and a selected visual style are required before saving. Once these details are set, the Scene can be saved and becomes available for use.

---

## Creating Conditions in a Manual Scene

A **Scene Condition** defines the rule in the **when** section of a Scene. It determines _if_ and _when_ the Scene should run. Conditions can be based on device states, time, weather, or solar events, and can be combined using logical operators such as **AND** and **OR**.

**Common types of Conditions include:**

| **Condition Type**           | **DeScription**                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **_Device based_**           | Runs when a specific Shelly device state/value matches a defined rule (relay ON/OFF, temperature, humidity, motion, door open, power consumption, etc.) |
| **_Time based_**             | Runs when the current time/date matches the configured rules                                                                                            |
| **_Alarm based_**            | Runs when a configured alarm is triggered                                                                                                               |
| **_Weather forecast based_** | Triggers based on forecasted weather for your location                                                                                                  |
| **_Sunrise/Sunset based_**   | Triggers according to sunrise or sunset times (automatically adjusted by season)                                                                        |

<img src="/img/script-creation/scene-add-condition.png" alt="Scene add condition" width="600" />

---

## Converting to a Script

Scenes created through the UI can be converted into Scripts when more advanced logic is needed-such as variables, loops, or additional conditional structures.

> ⚠️ **Important:** **Only Scenes created via the UI can be converted.**  
> Scenes created from templates or empty Scripts are already script-based and do not require conversion.

To convert a Scene:

1. Select the Scene you want to convert.

<img src="/img/script-creation/scene-before-conversion.png" alt="Select a Scene" width="250" />

2. Open the right-hand menu and press the `<>` button.  
   A conversion option will appear.

<img src="/img/script-creation/convert-scene-to-script-button.png" alt="Convert a Scene to a Script" width="600" />

When you confirm the conversion, a notification appears at the top of the screen:

<img src="/img/script-creation/confirm-scene-conversion.png" alt="Confirm Scene conversion" />
<img src="/img/script-creation/converted-Scene.png" alt="Converted Scene to a Script" width="600" />

After conversion, the Scene becomes a Script where you can freely edit and extend the logic using JavaScript. Find more details here [Custom Script](https://docs.sp.infn.dev/script-creation/custom-script-Scene)

**`⚠️ ONCE CONVERTED, THE Scene CANNOT BE REVERTED BACK TO A REGULAR UI Scene. ⚠️`**

---
