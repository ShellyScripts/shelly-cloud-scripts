---
sidebar_position: 2
---

# Scene

A Scene in Shelly Smart Control is an automation workflow that executes one or more actions when specific triggers occur and optional conditions are met. Scenes allow you to connect devices, sensors, schedules, and logic into a single automated behavior without writing code. They are ideal for creating smart routines, safety rules, and multi‑device interactions across your home or workspace.
Scenes run in the Shelly ecosystem and can coordinate multiple devices, even across different rooms or locations, depending on your setup.

## Scene parts

### Trigger (WHEN)

The trigger defines what starts the scene. It is the event that causes the evaluation of the scene and checks its conditions.
Common trigger types include:

- Time‑based triggers (specific time, sunrise/sunset)
- Motion detection
- Door/window opening
- Power consumption thresholds
- Temperature or humidity changes
- Button presses (single, double, long press)
- Device state changes (relay ON/OFF)

A scene can have one or multiple triggers.

### Condition (IF)

Conditions are optional filters that must be true for the scene to continue. Even if the trigger fires, the scene will not run unless all conditions are satisfied.
Examples of conditions:

- Time window (e.g., only between 18:00–23:00)
- Light level (e.g., only if illuminance < 50)
- Device state (e.g., only if the light is OFF)
- Weekdays/weekends
- Temperature or power thresholds
- Phase voltage checks (aVoltage, bVoltage, cVoltage)
  
Conditions allow you to create precise automations.

### Action (DO)

Actions define what the scene performs when the trigger and conditions are satisfied.
Typical actions include:

- Turning devices ON or OFF
- Setting dim levels or color temperature
- Activating another scene
- Sending notifications
- Adjusting thermostats or heating modes
- Controlling multiple devices simultaneously

A scene can execute one or many actions in sequence.

## Creating scenes

There are several ways to create scenes, depending on your experience level and the complexity of the automation. To create a scene you have to use the buttons in the menu

<img src="/img/introduction/scenes-menu.png" alt="Scenes menu" width="600" />

<!-- ![Scenes menu](images/scenes-menu.png) -->

With the _JS_ button you create a **Template** and a **Custom** scene. With the _+_ button you create a **Manual** scene.

You can create a scene in 4 ways:

- `Template` - predefined automation templates that cover common use cases.
Ideal for beginners or quick setup.
- `Custom` - a blank editor where you define your own triggers, conditions, and actions.
Useful when templates don’t match your scenario.
- `Manual` - a visual, step‑by‑step UI for building scenes without writing code.
You select triggers, conditions, and actions through menus.
- `Manual Scene with AI` - an AI‑assisted mode that helps you understand and build scenes by describing what you want in natural language. The structure is generated for you.

## Scene management interface

In the Scenes section, you can:

- View all existing scenes
- Enable or disable scenes
- Edit scenes
- Create new scenes 

Each scene is displayed with:
- Its name
- An ON/OFF toggle
- Status indicators showing whether the scene is active or disabled

This interface makes it easy to organize and maintain your automations.
