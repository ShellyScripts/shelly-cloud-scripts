---
sidebar_position: 2
id: scene
title: What is a scene?
sidebar_label: Scenes
---

## Scenes

A Scene in Shelly Smart Control is an automation workflow that executes one or more actions when specific triggers occur and optional conditions are met. Scenes allow you to connect devices, sensors, schedules, and logic into a single automated behavior without writing code. They are ideal for creating smart routines, safety rules, and multi‑device interactions across your home or workspace.
Scenes run in the Shelly ecosystem and can coordinate multiple devices, even across different rooms or locations, depending on your setup.

## Scene components

### Trigger (WHEN)

The trigger defines what starts the scene. It is the event that causes the evaluation of the scene and checks its conditions.
Common trigger types include:

- Time‑based triggers (specific time, sunrise/sunset).
- Motion detection.
- Door/window opening.
- Power consumption thresholds.
- Temperature or humidity changes.
- Button presses (single, double, long press).
- Device state changes (relay ON/OFF).

A scene can have one or multiple triggers.

### Condition (IF)

Conditions are optional filters that must evaluate to true for the scene to execute. Even if the trigger is activated, the scene will run only if all defined conditions are met.
Examples of conditions:

- Time window (e.g., only between 18:00–23:00).
- Light level (e.g., only if illuminance < 50).
- Device state (e.g., only if the light is OFF).
- Weekdays/weekends.
- Temperature or power thresholds.
- Phase voltage checks (aVoltage, bVoltage, cVoltage).

Conditions allow you to create precise automations.

### Action (DO)

Actions define what the scene performs when the trigger and conditions are satisfied.
Typical actions include:

- Turning devices ON or OFF.
- Setting dim levels or color temperature.
- Activating another scene.
- Sending notifications.
- Adjusting thermostats or heating modes.
- Controlling multiple devices simultaneously.

A scene can execute one or many actions in sequence.

## Creating scenes

There are several ways to create scenes, depending on your experience level and the complexity of the automation. To create a scene you have to use the buttons in the menu.

<img src="/img/introduction/scenes-menu.png" alt="Scenes menu" width="600" />

<!-- ![Scenes menu](images/scenes-menu.png) -->

If you are comfortable with coding, you can use the **JS button** to create a new scene from a **Template** or a **Custom scene** from scratch.

- **Template** - predefined automation templates that cover common use cases. Ideal for beginners or quick setup.
- **Custom** - a blank editor where you define your own triggers, conditions, and actions. Useful when templates don't match your scenario.

If you prefer a visual, step‑by‑step UI for building scenes without writing code, use the **+ button** to create a **Manual scene**. You can select and set up triggers, conditions, and actions, all through the menus.
Or you can explore the last option - **Manual Scene with AI** - an AI‑assisted mode that helps you understand and build scenes by describing what you want in natural language. The structure is generated for you.

## Scene management interface

The Scenes interface provides a clear and intuitive way to manage your smart home automations. It brings all your custom scenarios together in one place, allowing you to quickly review what is active, make adjustments, or create entirely new automations.

Each scene is presented with its name, an ON/OFF toggle, and visual indicators that show whether it is currently enabled or inactive. This organized layout helps you maintain full control over your environment and ensures that every automation works exactly the way you want it to.

<img src="/img/introduction/scenes-interface.png" alt="Scenes interface" width="600" />
