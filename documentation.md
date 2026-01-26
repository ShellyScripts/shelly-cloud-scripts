---
title: "Shelly Scenes Scripting"
---

# Introduction

This documentation is here to guide you through the main parts of the Shelly Control scripts in a simple and approachable way.

We will start by looking at the different ways scenes can be created, giving you a clear picture of the templates and deviced that are used.

Then we will walk you through the scripts — how they’re structured, what they do, and how you can create your own.

You will also find an overview of the devices used in the system and how each one fits into the bigger workflow. To make your work easier, we’ve included the templates that support the project and help keep everything consistent.

Throughout the documentation, you will see screenshots that show how the features look in action, along with code examples that demonstrate how to use them in practice. The goal is to make everything as understandable as possible, so you can quickly get comfortable and start building your own scripts.

## Short description of the main components

### Scene

A Scene in Shelly Smart Control is an automation that runs actions when a trigger happens and conditions are met.

#### Scene parts

- `Trigger (WHEN)` - what starts it (time, motion, door open, power, temperature, etc.)
- `Condition (IF)` - checks parameters (time window, light level, device state, weekdays, thresholds, etc.)
- `Action (DO)` - something to be executed (turn on/off, set dim level, activate scene, run URL action/webhook, etc.)

To create a scene you have to use the buttons in the menu

![Scenes menu](Images/scenes-menu.png)

With the _JS_ button you create a **Template** and a **Custom** scene. With the _+_ button you create a **Manual** scene.

You can create a scene in 3 ways:

- `Template` - you can use a template with predefined functions
- `Custom` - start with a blank editor and implement the functions
- `Manual` - use the UI to create a scene with actions

### Script

A script (Shelly Script) is a custom automation program that controls your devices based on logic you define.

#### What it is used for

Some actions cannot be achieved through a UI, so we use scripts.
Scripts have more advanced rules than Scenes:

- combined conditions
- timers/delays
- counters
- “if/else” logic
- custom triggers

#### How it works

- `variables/params` - store limits and device parameters (temp limits, device IDs)
- `init()` - runs once on start; sets triggers and active time
- `when()` - checks if the rule is true (returns true/false)
- `doBlock()` - executes actions (turn on/off, set level)

# Create Scene

The scene represents some action that the user sets.
Scenes are used for home automation. We can create a scene in 3 ways:

- `Template Script Scene` - using a template
- `Custom Script Scene` - using your own scene name and logic
- `Manual Scene` - using the UI

## Creating

### Template Scene

![Open template scene modal](Images/open-template-scene-modal.png)

First, you choose a template and the which sets the name of the scene.

![Add template scene modal](Images/add-template-scene.png)

Examples:

- Air condition heating
- Auto power save
- Smart curtain controller
- Motion Light

and many others

Every template has a short description about the processes it executes.

Scene parts:

![Template scene parts](Images/template-scene-parts.png)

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
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("use_id_here"); // Air conditioner
var tempSensor = deviceFactory.getDevice("use_id_here"); //Livingroom Temperature

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    tempSensor.temperature < params.minTemp ||
    tempSensor.temperature > params.maxTemp
  );
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

#### Functions

`init()` - Initialization of the scene. Happens once.

`when()` - Defines the condition under which the automation should run.

`doBlock()` - Triggers the action if `when()` is _true_.

### Custom Script Scene

![Open custom scene modal](Images/open-template-scene-modal.png)

In the text input you write a name for the scene.

![Custom scene modal](Images/custom-scene-modal.png)

After you press the _Add_ button you are taken to the script editor page. The functions are empty and you have to implement your own logic.

![Custom scene script editor](Images/custom-scene-script-editor.png)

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

![Scene details](Images/scene-details.png)

- `Scene name`
- `Select picture` - from your device or a default picture

# Script Structure

## What is a script

The script represents a _JavaScript_ program that runs on your Shelly environment to create custom automation.

With scripts you can do things like:

- React to events (button press, power change, sensor value)
- Make logic like if/else, timers

The program contains 3 functions:

- `init()`
- `when()`
- `doBlock()`

### Functions

`init()`

This is the script’s startup function.
When the script is started, _init()_ is called first to:

- Read your parameters/constants
- Set initial state/variables
- Register event handlers (button/input, power change, etc.)
- Start timers/intervals (periodic checks)

`when()`

Returns _true_ when the parameters meet a given condition/event.

`doBlock()`

Runs if the _when()_ block returned _true_.
_doBlock()_ triggers a defined action when the condition(s) is met.

### Parameters and variables

You can have `params` block. This is where the scene/script stores user-editable settings in one place.

```js
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

The script then reads these values in `when()` and `doBlock()`.

`Variables` are used to store and reuse values.

Why they matter:

- `Readability` - meaningful names make code easier to understand
- `Reuse` - avoid repeating the same value/device ID many times
- `State` - keep _memory_ (last temp, armed status, last run time)
- `Flexibility` - change one variable and the whole logic updates.

## Creating a Script

You can create a script in 3 different ways.
For the first 2 ways - "Create with your own name" and "Use a template" you press the _JS button_ is the navigation menu.

![Open template scene modal](Images/open-template-scene-modal.png)

1. `Create with your own name`

In the modal you enter a name for the script.

![Create your own script modal](Images/create-own-script-modal.png)

You start a blank script where you write/paste your code. Best for custom logic and advanced automations.

![Create your own script](Images/create-own-script.png)

2. `Use a template`

In the modal you pick a ready-made example.

![Create a script from a template](Images/create-script-from-template.png)

After you picked a template, you need to choose a room and devices to use.

![Description for the script template](Images/create-script-from-template-description.png)

Then you choose a time interval where the script is active

![Time interval for script template](Images/time-interval.png)

Then your example is ready and you can adjust the values or keep it as it is. This is the fastest way to get a working baseline.

3. `Convert a Scene to a script`

The app generates a script from an existing scene, so you can extend it with more complex logic (variables, loops, extra conditions).

First, you select the scene you want to convert. Second, on the right menu you press this button _<>_. A button for converting appears.

![Convert a scene to a script](Images/convert-scene-to-script-button.png)

When you press it an alert for confirmation is displayed at the top of the screen.

![Confirm scene conversion](Images/confirm-scene-conversion.png)

> ⚠️ Cannot be converted back to a scene

# Script Templates

We use templates to create a script because they give a working starting point

Main benefits:

- `Faster setup` - no need to write everything from scratch.
- `Fewer mistakes` - structure, events, and timers are already correct.
- `Best practices included` - common patterns (overheat protection, delays, retries).
- `Easy to customize` - you usually only change a few values (device ID, temperature/power limits, timeouts).

When you press the _JS_ button in the _All Scenes_ screen a modal pops up.

![Open templates modal](Images/open-template-scene-modal.png)
![Templates modal](Images/add-template-scene.png)

### Templates

`Air condition heating` - turns AC on/off based on room temperature.

`Auto power saver` - turns off house lights and AC when the main door is closed.

`Smart curtain controller` - opens or closes the curtains based on light levels.

`Humidy regulator` - turns the humidifier on when the air is too dry and off when humidity
rises above the ideal range.

`Motion light` - turns the light on when motion is detected.

`Mourning routine starter` - turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

`Night power saver` - turns off the TV and AC during late-night hours when no motion is detected.

`Window alert` - sends a phone notification whenever the window is opened.

`Smart AC controller` - turns on the AC when it's hot, but only if the window is closed, and turns if off when the temperature drops.

`Auto power saver with motion` - turns TV, lights and AC off when there is no motion in living room and bedroom for 15 minutes. If motion is detected again after 18:00, the lights turn on.

`Window aware heating` - turns heating on when temperature is below threshold and all windows are closed.

`Weekday morning starter` - turns on the kitchen light and coffee machine at 7:00 AM on weekdays. If it's dark and someone is at home - both turn on; if it is bright - only the coffee machine turns on.

`Night motion control` - turns off lights and AC between 00:00 and 05:00 if there is no motion. If motion is detected during this period, only the hallway light turns on, while AC stays off.

`Smart bathroom heating` - controls bathroom heating based on temperature and motion. If temperature falls below 20°C and motion is detected - heating turns on.

`Smart entry control` - controls hallway light and TV based on door opening time and room motion.

`Smart hallway lighting` - turns on hallway light when motion is detected and it is dark. The light stays on for 5 minutes, then turns off if no further motion is detected.

`Smart pool heating` - controls pool heating based on water temperature and pump status.

`Garage motion light` - controls garage light based on two motion sensors. If either motion sensor detects movement - light turns on.

`Button door control` - controls doors based on button presses. If any button is pressed twice - front door closes. If any button is pressed three times - garage door opens.

`Car charge status` - sends notifications based on car charging status using power meter.

`AC window control` - controls AC based on window status and temperature. If AC is on and the window opens - AC turns off and a notification is send.

`Morning temp control` - controls kitchen heating based on morning temperature.

`Motion aware living room` - turns on living room light based on motion and light.

`Evening heating control` - controls evening heating based on temperature and window status.

`Night auto-off and coridor light` - turns off TV and AC if there is no motion at night for at least 15 minutes. Turns on corridor light if motion is detected.

# Script Page Buttons

On this page you have 2 buttons:

- `Add` - creates a new script entry on the device, so you can name it and start editing/importing code
- `Save` - saves the current script (or any edits you made) so it’s stored on the device/app

You can add one of the following entries:

- `Device` - first select a room where you want the device to be and then select the device. The selection for both is made via a drop-down list.This creates a variable with an id that corresponds to the selected device.
- `Nested scene` - this allows us to use scenes in the code. A variable for the scene is created.
- `Alarm` - allows creating an alarm variable. To use an alarm, you must have created it.
- `Group` - adds a group (multiple devices combined together) variable. The difference between the group variable and the other variables is that the _group id_ is an integer, while the others are a _string_.
- `Condition` - the condition type accepts two values ​​- _device_ or _time_
- `Action` - creates an automation action that runs when a condition is met
- `Active time` - sets a _time window_ when an action is allowed to run. Outside the window, the action wont't execute
- `Global variable` - creates a named value which is used to _store state_ or _reuse value_
- `Solar condition` - adds a condition that can be used to decide when an action should run. Example - only when there is solar surplus / production is high (run boiler/heater only on surplus)

### Device

Devices are added as variables and can be used anywhere in the script

### Nested scene

Nested scenes are added as variables and can be used anywhere in the script

### Alarm

Alarms are added as variables and can be used anywhere in the script

### Group

Groups are added as variables and can be used anywhere in the script

### Condition

#### Device types

| Device | Properties                                                                                                                                                                                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| button | battery, pressedLong, pressedOnce, pressedThreeTimes, pressedTwice                                                                                                                                                                                                 |
| emeter | add-on temperature, consumed,consumption, energy consumption, power consumed, power measured, voltage, turn on/off, toggle,                                                                                                                                        |
| light  | brightness, choosing color, choosing temperature, color, consumed, consumption, dim, double pressed, double pushed, energy, mode, on/off, power consumed, power consumption, temperature, toggle, add-on temperature, external sensor temperature, add-on humidity |
| relay  | power, connected, off, on, , pressedLong, pressed once, pressed three times, pressed twice, temperature, add-on humidity, connected, consumed, consumption, toggle, illumination                                                                                   |
| sensor | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value,                                                     |

Then a comparator (comparison operator) is used to check whether the condition meets a specified _value (in %)_.

The property is watched as a _trigger_ or a _condition_

#### Property as a Trigger

Trigger is the event that starts an automation running. You can choose one of the following trigger cases:

- Condition (check)
- DeviceTrigger on any change (check)
- DeviceTrigger once with value (check)
- DeviceTrigger once with hold off (check, holdOff)
- Repeated DeviceTrigger (check)

The trigger is initialized in the _init()_ function. _when()_ checks whether the condition is met and returns _true/false_

#### Property as a Condition

Checks a specific device parameter and triggers an action only if it matches a rule

### Action

Has 3 condition types

| Action type  | Contains                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------- |
| Device       | You choose a device and actions to apply to it (on, off)                                          |
| Notification | Could be activity log or alexa notification                                                       |
| Scene        | You choose a scene and apply scene actions - disable, enable, isFulfilled, runDo, toggle, trigger |

Actions are added to the `doBlock()` function.

Device actions set values to parameters:

```js
fridge.on = {
  value: true,
  timeout: { wait: 45, unit: "seconds" },
  delay: { wait: 5, unit: "seconds" },
};
```

Only relays have timeout

While scene actions and notification actions call functions with 1 or more parameters passed to the function:

Scene action:

```js
myTestScene.runDo();
```

Notification action:

```js
sceneUtils.logActivity(message);
```

### Active time

You set an interval in which an action can be performed.
First select a day(s) of the week using a checkbox.

> ⚠️ At least 1 day must be selected.

Then a start and end time interval is selected.

> ⚠️ The interval must be at least 1 minute

Active time is initialized in the `init()` function

### Global variable

Global variables are persistent values that the script can save and reuse (even after reboot). These variables can have 1 of the 2 types:

| Type | Description                                             |
| ---- | ------------------------------------------------------- |
| Get  | Reads the saved value (loads it into your script logic) |
| Set  | Writes/Updates the value                                |

The variable has a name and is added to a block.

If the type is _Get_ it can be used in:

- When
- Do
- Else

If the type is _Set_ you add a value to the variable. If no value is entered, the variable is _undefined_

Variables with type _Set_ can be used in:

- Init
- When
- Do
- Else

When a variable is first defined, by default it is initialized in the _init_ block

### Solar condition

This is a sun event-based trigger using your location.

#### Fields

- `Event` - what solar moment triggers it (sunrise or sunset)
- `Direction` - wheter it is _before_ or _after_ a given position of the sun
- `Time` - an offset from the event

This event is added to the _init_ block with its parameters

# Examples

Here are some examples of scenes created using templates. Templates are easy to use and they give a working starting point.

## Auto Re-Enable Light

```js
var relay = deviceFactory.getDevice("x"); // Light

function init() {
  relay.setTriggerOnAnyChange("off");
}

function doBlock() {
  relay.off = { value: false, delay: { wait: 5, unit: "seconds" } };
}
```

### Summary

This script makes sure the “Light” relay can’t stay OFF. Whenever the relay is turned OFF, it automatically turns it back ON after 5 seconds.

### How it works

- **relay** - points the script to the relay/light device.
- **init()** - setTriggerOnAnyChange("off") makes the script react whenever the relay’s OFF state changes (it gets switched off).
- **doBlock()** - sets relay.off = false with a 5-second delay, which effectively means “turn it ON after 5 seconds”.

## Тurn on the kitchen light and coffee machine

Automatically turns on the kitchen light and coffee machine at 7:00 AM on weekdays.

```js
// Generated Parameters
const params = {};

var kitchenLight = deviceFactory.getDevice("x"); // Light
var coffeeMachine = deviceFactory.getDevice("y"); // Coffee

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return sceneUtils.checkSchedule("07:00", [1, 2, 3, 4, 5]);
}

function doBlock() {
  kitchenLight.on = true;
  coffeeMachine.on = true;
}
```

### Summary

Every Monday–Friday at 07:00 AM, it turns Kitchen Light = ON and Coffee Machine = ON.

### How it works

- **deviceFactory.getDevice()** - creates references to your two target devices (you must replace with real IDs).
- **init()** - sets the automation _Active time_ to the whole day - 1439 minutes (00:00 - 23:59) and all days (Monday - Sunday).
- **when()** - returns _true_ when the schedule matches 07:00 AM on workdays (Monday-Friday).
- **doBlock()** - runs if _when()_ is true; turns ON both devices.

## Turn off lights and AC when the door is closed

Turns off house lights and AC automatically when the main door is closed.

```js
// Generated Parameters
const params = {};

var mainDoor = deviceFactory.getDevice("x"); // Stove
var houseLights = deviceFactory.getDevice("y"); // Color Light
var ac = deviceFactory.getDevice("z"); // Air conditioner

function init() {
  mainDoor.setTriggerOnce("closed");
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return houseLights.on || ac.on;
}

function doBlock() {
  houseLights.off = true;
  ac.off = true;
}
```

### Summary

A trigger is set when the door is closed. This turns OFF the house lights and the ac. The script is active from 00:00 to 23:59, Monday-Sunday

### How it works

- **init()**:
  - _setTriggerOnce("closed")_ - runs the automation once each time the door reports “closed”
  - _setActiveTime_ - enables it 00:00–23:59 (1439 minutes), Monday-Sunday
- _when()_ - only proceeds if either lights or ac are currently ON (avoids pointless actions).
- _doBlock()_ - forces both devices to OFF.

## Turn the light on when motion is detected

Automatically turns the light on when motion is detected in low light conditions and turns it off when no motion is detected.

```js
// Generated Parameters
const params = {
  illuminanceValue: 50,
};

var light = deviceFactory.getDevice("x"); // Color Light
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor

function init() {
  motionSensor.setTriggerOnAnyChange("motion");
  motionSensor.setRepeatedTrigger("illuminance < " + params.illuminanceValue);
  sceneUtils.setActiveTime({
    start: "18:00",
    duration: "720",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return (
    motionSensor.motion && motionSensor.illuminance < params.illuminanceValue
  );
}

function doBlock() {
  if (light.off) {
    light.on = true;
  } else if (motionSensor.noMotion) {
    light.off = true;
  }
}
```

### Summary

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 → turns the light ON. When the sensor reports noMotion → turns the light OFF.

### How it works

- **params.illuminanceValue** sets the darkness threshold (50).
- **init()**:
  - _setTriggerOnAnyChange("motion")_ reacts to motion state changes
  - _setRepeatedTrigger("illuminance < 50")_ keeps triggering while it’s dark
  - _setActiveTime_ limits execution to 18:00–06:00 daily
- **when()** - returns the result from:
  - motion == true AND illuminance < 50
- **doBlock()** - turns ON if currently off; otherwise, if noMotion, turns OFF.

## Turn on/off AC

Automatically turns AC on/off based on room temperature.

```js
// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("use_id_here"); // Air conditioner
var tempSensor = deviceFactory.getDevice("use_id_here"); //Livingroom Temperature

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    tempSensor.temperature < params.minTemp ||
    tempSensor.temperature > params.maxTemp
  );
}

function doBlock() {
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

### Summary

Works from 00:00 to 23:59, all days.

- If room temperature < 22°C → sets AC ON.
- If room temperature > 25°C → sets AC OFF.

### How it works

- **params** - defines thresholds:
  - minTemp=22
  - maxTemp=25
- **init()** - enables _Active time_ and sets repeated triggers whenever temperature goes below/above the limits, so the automation re-evaluates automatically.
- **when()** - returns true if temp is outside the limits (below min OR above max).
- **doBlock()** - applies the action depending on which limit was crossed.
