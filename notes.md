# Manual with AI

![Open Scene assistant](Images/open-scene-ai-assistant.png)

When you press the _AI_ button a chat opens.

![Scene assistant](Images/scene-assistant.png){ width:50% }

The Scene Assistant helps you build a scene by turning your idea into the same 3 blocks:

- WHEN (conditions)
- DO (actions)
- You can make edits at any time

#### How it works

You have 3 options:

- `Create a new scene` - the AI helps you create a fully working scene while giving you detailed explanations of each step of the creation process.
- `Edit an existing scene` - you provide the name of the scene you want to edit, and the AI will help you with that.
- `Direct command`

#### Create a new scene

You describe the automation (When motion is detected, turn on hallway light for 2 min). It suggests the needed conditions (time/device/sensor state) and actions (turn on/off, set level, run sequence).

For a faster work use the suggestions from the assistant. It gives you clear descriptions and asks you if you want to modify something.

![alt text](Images/create-scene-ai-1.png)
![alt text](image-3.png)
![alt text](image-4.png)
![Scene is ready](Images/scene-is-ready.png){ width: 50% }

Finally, it gives you the completed scene parts. In this case are

- Room;
- Name;
- Active time;

You can confirm or modify the generated automation.

When you confirm a modal is showed that indicates that the scene is loading.
![Scene is created](Images/scene-is-created.png)

After than, the scene appears in your scenes collection and it looks and behaves like the others.

![Scene AI parameters](Images/scene-ai-parameters.png){ width: 50% }

#### Edit an existing scene

![Edit scene with AI](Images/edit-scene-ai-1.png){ width: 50% }

After providing the scene name, the chatbot infers what the scene is used for.

**Example scene** - Weekday TV and AC Schedule
**Summary**

When

- Every weekday at 6:00 am (activates scene) OR Every weekday at 3:30 pm (activates scene)

Do

- Turn TV on
- Turn Air conditioner on

Then the AI asks you what you want to change in the scene.

![Edit scene with AI](Images/edit-scene-ai-2.png){ width: 50% }
![Edit scene with AI](Images/edit-scene-ai-3.png){ width: 50% }
![Edit scene with AI](Images/edit-scene-ai-4.png){ width: 50% }

After you have made your edits, he summarizes the action in the scene and asks you if you are happy with the change.

The difference in the scene is that instead of activating at 6:00 am, it happens at 7:00 am. In addition, his TV was set to stay on for 5 minutes.

![Edit scene with AI](Images/edit-scene-ai-5.png){ width: 50% }

AI asks you if you want to change the given scene settings or keep them as they are.
When you press _Confirm_, the changes are applied and the scene behaves differently from its initial state.
If you press _Modify_, you tell the AI what you would like to change. After you have made your changes, you will be asked again if you want to save them or continue editing.

#### Direct command

A Direct command lets you control a device immediately from the chat, without creating or editing a Scene. It is meant for quick, one-time actions. You select a device (or group), pick the action and confirm.

Typical actions

- On / Off, Toggle
- Set level (dimmers / RGB lights)

> ⚠️ To be controlled, the device must be online.
> ⭐ Key difference vs Scene: no trigger/conditions; it runs now.
> ✏️ When you tap **New Chat**, the current chat is cleared and a blank screen for a new chat is displayed.

# Manual Scene

![Open scene modal](Images/open-scene-modal.png)

We start with adding a condition (rule that must be true to run an action).
A Scene condition is the rule in the **when** part of a scene that decides if/when the scene should run
It’s usually built from one or more checks, such as:

- _Device-based_ - a device state/value (relay ON/OFF, temperature, humidity, motion, door open, power, etc.)
- _Time-based_ - specific time, weekdays, or time window
- _Solar_ - sunrise/sunset (based on location)
  There are several conditions between which the user can choose:

![Scene add condition](Images/scene-add-condition.png){ width=50% }

| Condition              | Description                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Device based           | Scene runs only when a specific Shelly device state/value matches a rule                                               |
| Time based             | Scene runs only when the current time/date matches rules                                                               |
| Alarm based            | Scene runs with an alarm set                                                                                           |
| Weather forecast based | Scene can trigger based on the forecasted weather for your location (not a local sensor).                              |
| Sunrise/Sunset based   | Scene that triggers actions according to the sunrise or sunset time for your location (automatically adapts by season) |

We can add conditions and combine them with _AND_/_OR_.

![Scene conditions](Images/scene-conditions.png){ width=50% }

Then we add actions:

![Scene actions](Images/scene-actions.png){ width=50% }

| Action | Description                                                |
| ------ | ---------------------------------------------------------- |
| Device | What the app should do to a device when the scene triggers |
| Notify | Sends a notification when the scene triggers               |
| Group  | When a scene triggers - turn on/off a group of devices     |
| Scene  | Execute actions, enable or disable scene                   |
| Alarm  | Enables or disables an alarm                               |

Scenes are allowed to be executed in specific intervals:

- `Day(s) of the week` (Monday - Sunday)
- `Time interval`
  - Start time - (00:00 - 23:59)
  - End time - (00:00 - 23:59)

> ⚠️ CAUTION
> At least 1 day must be selected.
> Time interval must be at least 1 minute long.

More options:

- `Enable scene` - if a scene is disabled it can be enabled only manually
- `Execute the scene on save or edit` - used for testing

Select a room (folder that groups devices by their physical location)

Details:

![Scene details](Images/scene-details.png){ width=50% }

- `Scene name`
- `Select picture` - from your device or a default picture

# Script

A Script (Shelly Script) is a custom automation program that executes logic you define. Scripts allow you to build advanced, stateful, and highly flexible automations that go beyond what can be achieved through the standard UI or Scenes.

#### What it is used for

Some automation scenarios cannot be implemented using Scenes alone. Scripts provide a more powerful logic engine with capabilities such as:

**Combined conditions**
Evaluate multiple conditions together, including complex logical expressions.

**Timers and delays**
Implement waiting periods, cooldowns, or scheduled logic inside the script.

**Counters and state tracking**
Keep track of how many times something has happened or maintain custom state.

**If/else logic**
Execute different actions depending on conditions - something Scenes cannot do directly.

**Custom triggers**
React to events or state changes that are not supported as triggers in Scenes.

In addition to these capabilities, scripts are preferred over Scenes in several specific situations:

**When you need multiple Scenes to work together**
Instead of maintaining several separate Scenes that depend on each other, a single script can coordinate all logic in one place.

**When you need explicit behavior**
Scripts allow full logic, making it possible to define what should happen when a condition is not met.

**When an automation must run a specific number of times**
Scripts can count executions, limit how many times an action occurs, or stop after a defined number of repetitions.

#### How it works

- `variables/params` - store limits and device parameters (temp limits, device IDs)
- `init()` - runs once on start; sets triggers and active time
- `when()` - checks if the rule is true (returns true/false)
- `doBlock()` - executes actions (turn on/off, set level)

# Groups of virtual components

Once created, the group appears in the list and becomes part of the device’s home page layout.
Purpose of Groups in This Context
The Groups page allows the user to:

- Organize virtual components into meaningful categories
- Control how components appear on the device’s home screen
- Keep related automation logic together (e.g., thermostat controls, security states, energy readings)
- Optionally expose a group as a standalone device for simplified access
  This structure ensures that even complex sets of virtual components remain intuitive and easy to manage.

# Actions

Creates an automation action that runs when a condition is met.

Has 3 condition types

| Action type  | Contains                                                                             |
| ------------ | ------------------------------------------------------------------------------------ |
| Device       | You choose a device and actions to apply to it (on, off)                             |
| Notification | Could be activity log or alexa notification                                          |
| Scene        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger |

Actions are added to the `doBlock()` function.

![Script page add device action](Images/script-add-device-action.png){ width=50% }

Device actions set values to variables:

```js
fridge.on = {
  value: true,
  timeout: { wait: 45, unit: "seconds" },
  delay: { wait: 5, unit: "seconds" },
};
```

> 💡 Only relays have timeout

While scene actions and notification actions call functions with 1 or more parameters passed to the function:

Scene action:

![Script page add scene action](Images/script-page-add-scene-action.png){ width=50% }

```js
myTestScene.runDo();
```

Notification action:

![Script page add notification action](Images/script-page-add-notification-action.png){ width=50% }

```js
sceneUtils.logActivity(message);
```

#

#

#

#
