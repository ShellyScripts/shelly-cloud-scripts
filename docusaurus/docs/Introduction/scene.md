---
sidebar_position: 2
id: scene
title: What is a Scene?
sidebar_label: Scene
---

[**Shelly**](https://www.shelly.com/) offers a wide range of smart devices to suit your specific automation needs - whether you want to control lighting, heating, or appliances.

[**Shelly Smart Control App**](https://www.shelly.com/pages/shelly-app) and [**Shelly Cloud**](https://control.shelly.cloud/) help you to control your Shelly devices remotely, to easily configure devices, manage their settings individually, and create personalized **Scenes** by combining them to trigger certain actions in your home automation.

A Scene in Shelly Smart Control is an automation workflow that executes one or more actions when specific triggers occur and optional conditions are met. Scenes allow you to connect devices, sensors, schedules, and logic into a single automated behavior without writing code. They are ideal for creating smart routines, safety rules, and multi‑device interactions across your home or workspace.

Scenes run in the Shelly ecosystem and can coordinate multiple devices, even across different rooms or locations, depending on your setup.

## Creating Scenes

:::info
To create a scene, you need a Shelly account and at least one registered device.
:::

Scenes are created in [**Shelly Cloud**](https://control.shelly.cloud/) or the [**Shelly Smart Control App**](https://www.shelly.com/pages/shelly-app) using three methods:

- **Manual Scene (+)** - A visual UI for building Scenes by selecting triggers, conditions, and actions.
- **Manual Scene with AI (AI)** - Describes desired automation in natural language to generate the scene structure.
- **Scene Scripting (JS)** - A code-based editor for developers requiring full control over logic. Includes templates and snippets. Learn more about [Scene Scripting](https://docs.sp.infn.dev/Introduction/script)

<img src="/img/introduction/scenes-menu.png" alt="Scenes menu" width="600" />

<!-- ![Scenes menu](images/scenes-menu.png) -->

### Standard Scene creation

If you prefer a visual, step‑by‑step UI for building scenes without writing code, use the **+ button** to create a **Manual scene**. You can select and set up triggers, conditions, and actions, all through the menus. This workflow is useful for quick setup or when a visual overview is preferred.

### Creating Scene with AI

You can explore the option for **Manual Scene with AI** - an AI‑assisted mode that helps you understand and build scenes by describing what you want in natural language. The system generates the scene structure for you, making it easier to build complex workflows while learning the underlying structure of triggers, conditions, and actions.

### Advanced automation

If you prefer a code-based approach, use the **JS** button. This opens the scripting editor, allowing you to create a scene from a **Template** or a **Custom** blank script. This is ideal for developers or advanced users who want full control over triggers, conditions, and actions. **Snippets** can be used here to insert reusable components into your script.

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

:::info
A scene can include one or multiple triggers, and conditions ensure that the automation runs only when the specified criteria are met, enabling precise control.
:::

### Actions

Actions define what happens when triggers occur and conditions are met. A scene can execute one or multiple actions in sequence.

**Typical actions include:**

- Turning devices ON or OFF.
- Setting dim levels or color temperature.
- Activating another scene.
- Sending notifications.
- Adjusting thermostats or heating modes.
- Controlling multiple devices simultaneously.

A scene can execute one or many actions in sequence.

### Settings and details

In addition to triggers, conditions, and actions, each scene includes configuration settings that define how and when it operates within the system.

**These settings include:**

**Active Time** - Defines a schedule during which the scene is allowed to execute. Outside this time window, the scene will not run even if its triggers and conditions are met.

**More Options** - Additional parameters that control how the scene behaves at runtime, independent of its triggers and conditions.

**Select room** - Associates the scene with a specific room for organizational and UI grouping purposes.

**Details** - Includes the scene name and layout preferences used for user interface display and organization.

These configuration options allow you to control not only the logic of a scene, but also its operational context and presentation within the system.

## Scene management interface

The **All Scenes** screen provides a clear and intuitive way to manage your smart home automations. It brings all your custom scenarios together in one place, allowing you to quickly review what is active, make adjustments, or create entirely new automations.

Each scene is presented with its name, an ON/OFF toggle, and visual indicators that show whether it is currently enabled or inactive. This organized layout helps you maintain full control over your environment and ensures that every automation works exactly the way you want it to.

<img src="/img/introduction/scenes-interface.png" alt="Scenes interface" width="600" />

## Other resources

For additional guidance and reference materials about Shelly, devices, and How to work with Shelly Smart Control, you can consult the following resources:

[**Shelly Knowledge Base**](https://kb.shelly.cloud/knowledge-base/) - Official documentation for Shelly devices, firmware, Shelly Smart Control Guides.

---

_These external resources provide further examples, best practices, and reference material to complement this guide and help you implement complex automation scenarios._
