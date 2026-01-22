# Create Scene

The scene represents some action that the user sets.
Scenes are used for home automation. We can create a scene in two ways:

- `Script Scene` - using JavaScript code
- `Manual Scene` - using the UI

## Creating

### Script Scene

![Open script scene modal](Images/open-script-scene-modal.png)

First we add a name for the scene. We can create out own name or use a template.

![Add script scene modal](Images/add-script-scene.png)

Examples:

- Air condition heating
- Auto power save
- Smart curtain controller
- Motion Light

and many others

Every template has a short description about the processes it executes.

Scene parts:

![Script scene parts](Images/script-scene-parts.png)

| Part       | Description                                                         |
| ---------- | ------------------------------------------------------------------- |
| Rooms      | Organize your devices by phisical space                             |
| Devices    | All your added Shelly products                                      |
| Parameters | Input values used to run with chosen settings (depends on template) |

Scenes are allowed to be executed in specific intervals:

![Time interval](Images/time-interval.png)

- `Day(s) of the week` (Monday - Sunday)
- `Time interval`
  - Start time - (00:00 - 23:59)
  - End time - (00:00 - 23:59)

> ⚠️ CAUTION
> At least 1 day must be selected.
> Time interval must be at least 1 minute long.

If all of the previos steps are completed, script is generated.

```js
const params = {
  // add parameters here
};

function init() {
  // initialization
}

function when() {
  // check if parameters meet a condition
}

function doBlock() {
  // trigger action when a condition is met
}
```

#### Functions

`init()` - Initialization of the scene. Happens once.

`when()` - Defines the condition under which the automation should run.

`doBlock()` - Triggers the action if `when()` is _true_.

### Manual Scene

![Open scene modal](Images/open-scene-modal.png)

We start with adding a condition (rule that must be true to run an action)

There are several conditions between which the user can choose:

![Scene add condition](Images/scene-add-condition.png)

| Condition              | Description                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Device based           | Scene runs only when a specific Shelly device state/value matches a rule                                               |
| Time based             | Scene runs only when the current time/date matches rules                                                               |
| Alarm based            | Scene runs with an alarm set                                                                                           |
| Weather forecast based | Scene can trigger based on the forecasted weather for your location (not a local sensor).                              |
| Sunrise/Sunset based   | Scene that triggers actions according to the sunrise or sunset time for your location (automatically adapts by season) |

We can add conditions and combine them with _AND_/_OR_.

![Scene conditions](Images/scene-conditions.png)

Then we add actions:

![Scene actions](Images/scene-actions.png)

| Action | Description                                                |
| ------ | ---------------------------------------------------------- |
| Device | What the app should do to a device when the scene triggers |
| Notify | Sends a notification when the scene triggers               |
| Group  | When a scene triggers - turn on/off a group of devices     |
| Scene  | Execute actions, enable or disable scene                   |
| Alarm  | Enables or disables an alarm                               |

Scenes are allowed to be executed in specific intervals:

![Time interval](Images/time-interval.png)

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

Select a room (“folder” that groups devices by their physical location)

Details:

![Scene details](scene-details.png)

- `Scene name`
- `Select picture` - from your device or a default picture
