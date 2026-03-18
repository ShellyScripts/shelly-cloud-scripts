---
sidebar_position: 2
id: scene
title: Scenes in Shelly
sidebar_label: Scene
---

[**Shelly**](https://www.shelly.com/) offers a wide range of smart devices to suit your specific automation needs - whether you want to control lighting, heating, or appliances.

[**Shelly Smart Control App**](https://www.shelly.com/pages/shelly-app) and [**Shelly Cloud**](https://control.shelly.cloud/) help you to control your Shelly devices remotely, to easily configure devices, manage their settings individually, and create personalized **Scenes** by combining them to trigger certain actions in your home automation.

A Scene in Shelly Smart Control is an automation workflow that executes one or more actions when specific triggers occur and optional conditions are met. Scenes allow you to connect devices, sensors, schedules, and logic into a single automated behavior without writing code. They are ideal for creating smart routines, safety rules, and multi‑device interactions across your home or workspace.

Scenes run in the Shelly ecosystem and can coordinate multiple devices, even across different rooms or locations, depending on your setup.

---

## Creating Scenes

:::important
To create a scene, you need a [Shelly account](https://control.shelly.cloud/#/login) and at least one Shelly device.
:::

<!-- ![Scenes menu](images/scenes-menu.png) -->

Scenes are created in Shelly Cloud or the Shelly Smart Control App using these methods:

- Manual Scene (+): A visual UI for building scenes by selecting triggers, conditions, and actions.

- Scene with AI (AI): Describes desired automation in natural language to generate the scene structure.

- [Scene Scripting](/docusaurus/docs/script-creation/custom-script-scene.md) (JS): A code-based editor for developers requiring full control over logic. Includes [**templates**](/docusaurus/docs/script-creation/template-scene.md) and [**snippets**](/docusaurus/docs/snippets).

---

## Scene components

A scene in Shelly Smart Control is composed of these core components: **Triggers and Conditions** (WHEN & IF), **Actions** (DO), and other **Settings** (active time, rooms, details etc.). These elements work together to define when and how automation is executed.

### Triggers and Conditions

**Triggers** define what starts a scene. They are the events that initiate the evaluation of conditions and determine whether the scene should run.

**Conditions** act as filters that must evaluate to true for the scene to execute. Even if a trigger occurs, the scene will run only when all defined conditions are satisfied.

_Conditions can be combined using **AND / OR** logic for complex evaluation rules._

**Common trigger and condition types include:**

- Time‑based triggers (specific time - e.g., only between 18:00-23:00, sunrise/sunset, weekdays/weekends).
- Motion detection.
- Door/window opening.
- Light level (e.g., only if illuminance < 50).
- Power consumption thresholds.
- Temperature or humidity changes.
- Button presses (single, double, long press).
- Device state changes (relay ON/OFF).
- Phase voltage checks (aVoltage, bVoltage, cVoltage).

### Actions

Actions define what happens when triggers occur and conditions are met. A scene can execute one or multiple actions in sequence.

**Typical actions include:**

- Turning devices ON or OFF.
- Setting dim levels or color temperature.
- Activating another scene.
- Sending notifications.
- Adjusting thermostats or heating modes.
- Controlling multiple devices simultaneously.

:::tip
A scene can include one or **multiple triggers**, and conditions ensure that the automation runs only when the specified criteria are met, enabling precise control.

Each scene can execute **one or many actions** in sequence.
:::

### Settings and details

In addition to triggers, conditions, and actions, each scene includes configuration settings that define how and when it operates within the system.

**These settings include:**

**Active Time** - Defines a schedule during which the scene is allowed to execute. Outside this time window, the scene will not run even if its triggers and conditions are met.

**More Options** - Additional parameters that control how the scene behaves at runtime, independent of its triggers and conditions.

**Select room** - Associates the scene with a specific room for organizational and UI grouping purposes.

**Details** - Includes the scene name and layout preferences used for user interface display and organization.

These configuration options allow you to control not only the logic of a scene, but also its operational context and presentation within the system.

---

## Other resources

For additional guidance and reference materials about Shelly, devices, and How to work with Shelly Smart Control, you can consult the following resources:

[**Shelly Knowledge Base**](https://kb.shelly.cloud/knowledge-base/) - Official documentation for Shelly devices, firmware, Shelly Smart Control Guides.

---

_These external resources provide further examples, best practices, and reference material to complement this guide and help you implement complex automation scenarios._
