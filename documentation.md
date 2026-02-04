---
title: "Shelly Scenes Scripting"
---

# Introduction

This documentation is here to guide you through the main parts of the Shelly Control scripts in a simple and approachable way.

We will start by looking at the different ways scenes can be created, giving you a clear picture of the templates and deviced that are used.

Then we will walk you through the scripts - how they are structured, what they do, and how you can create your own.

You will also find an overview of the devices used in the system and how each one fits into the bigger workflow. To make your work easier, we have included the templates that support the project and help keep everything consistent.

Throughout the documentation, you will see screenshots that show how the features look in action, along with code examples that demonstrate how to use them in practice. The goal is to make everything as understandable as possible, so you can quickly get comfortable and start building your own scripts.

### Scene

A Scene in Shelly Smart Control is an automation that runs actions when a trigger happens and conditions are met.

#### Scene parts

- `Trigger (WHEN)` - what starts it (time, motion, door open, power, temperature, etc.)
- `Condition (IF)` - checks parameters (time window, light level, device state, weekdays, thresholds, etc.)
- `Action (DO)` - something to be executed (turn on/off, set dim level, activate scene, etc.)

To create a scene you have to use the buttons in the menu

![Scenes menu](Images/scenes-menu.png)

With the _JS_ button you create a **Template** and a **Custom** scene. With the _+_ button you create a **Manual** scene.

You can create a scene in 4 ways:

- `Template` - you can use a template with predefined functions
- `Custom` - start with a blank editor and implement the functions
- `Manual` - use the UI to create a scene with actions
- `Manual Scene with AI` - use the AI assistant to gain a descriptive understanding of the use of scenes

### Script

A Script (Shelly Script) is a custom automation program that executes logic defined by the user. Scripts enable advanced, stateful, and highly flexible automations that go far beyond what can be achieved through the standard UI or Scenes. They allow you to implement complex logic, maintain internal state, and react to events in ways that Scenes alone cannot support.

Scene Scripts are a separate type of automation script that run in the cloud, not on a specific device. They provide a global automation layer across the entire user profile.
Scene Scripts are designed for scenarios where automation must involve multiple devices, global data, or cloud‑based information.

#### How Scene Scripts differ from Scenes

#### 1. Execution environment

- Scene Scripts run in the cloud, not on a device
- They do not consume device resources
- They continue to operate even if individual devices reboot or temporarily disconnect

#### 2. Access to all devices

- They can react to events coming from any device in the user’s profile
- They can read information from all devices (sensors, states, power readings, etc.)
- They can send commands to any device, not only one

#### 3. Group control

- Scene Scripts can send group commands
- Useful for synchronized actions (e.g., turn off all lights in a group)

#### 4. Global context awareness

Scene Scripts have access to cloud‑based contextual information, including:

**Sunrise and sunset times** - Automatically adjusted for the user’s location

**Weather information** - Temperature, humidity, conditions

**User's profile data** - Device states, room assignments, groups, and more

#### 5. Global variables

- Scene Scripts can share information between scripts
- Global variables allow scripts to communicate, synchronize, or maintain shared state
- Enables multi‑script automation ecosystems

#### 6. Cross‑device event handling

Scene Scripts can react to:

- Events from any device
- Combined events from multiple devices
- Complex multi‑device conditions. This makes them ideal for whole‑home logic.

#### What Scene Scripts are used for

- Automations that depend on multiple devices
- Logic that requires global awareness (sunset, weather, location)
- Coordinated actions across rooms or groups
- Scenarios where device scripts are too limited or too isolated
- Sharing data between automations
- Cloud‑level logic that must run even when devices are offline or rebooting
- Automations that require mathematical expressions based on selected values or sensor readings

Scene Scripts can evaluate complex mathematical formulas using values chosen by the user or retrieved from any device. This allows implementing advanced conditions such as calculated thresholds, dynamic limits, proportional logic, or multi‑sensor computations that are not possible with standard Scenes.

#### How Scene Scripts work

Scene scripts follow a simple structure:

**variables / params**

Store configuration values such as:

- Temperature limits
- Device IDs
- Thresholds
- Custom state variables

**init()**

- Runs once when the script starts
- Sets up triggers, timers, and active periods
- Initializes variables

**when()**

- Evaluates whether the rule should run
- Returns true or false
- Used to check conditions continuously or on events

**doBlock()**

- Executes the actions if when() returns true
- Examples: turn on/off, set brightness, change mode

```javascript
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

function init() {
  button.setTriggerOnce("o1PressedTwice");
}

function when() {
  return (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;
}

function doBlock() {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

#### Summary

This script sends a phone alert notification when certain security-related events happen.

#### How the code works

**Devices**

- dwSensor: door/window sensor (checks if it is open)
- motionSensor: motion sensor (checks if there is motion)
- button: a button device (detects o1PressedTwice)

**init()**

- button.setTriggerOnce("o1PressedTwice") - registers the trigger event. The script will be evaluated when the button is double-pressed.

**when()**

- Returns true if either:
  1. Door is open AND motion is detected, OR
  2. the button was double-pressed.

**doBlock()**

- Sends a standard phone notification with text/key: "alert".

#### Functional Distinction between trigger and condition

- Trigger (set in init()) is what wakes the automation up. It defines the event(s) that cause the system to re-check your logic. In this script, only the button double-press is registered as a trigger.

- when() is the decision rule. It is evaluated when a trigger fires; only if it returns _true_ doBlock() will execute.

#### Comparison between Device Script and Scene Script

| Feature            | Device Scripts              | Scene Scripts                   |
| ------------------ | --------------------------- | ------------------------------- |
| Execution location | On the device               | In the cloud                    |
| Access to devices  | Only the local device       | All devices in the user profile |
| Reaction to events | Local device events         | Events from any device          |
| Commands           | Only to the local device    | To any device or group          |
| Weather data       | Not available               | Available                       |
| Sunrise/sunset     | Not available               | Available                       |
| Global variables   | Not available               | Available                       |
| Offline operation  | Works without internet      | Required cloud connectivity     |
| Best for           | Fast, device-specific logic | Whole home, multi-device logic  |

# Script creation

The scene represents some action that the user sets.
Scenes are used for home automation. Here are the 4 ways to create a scene:

### Template Scene

![Open template scene modal](Images/open-template-scene-modal.png)

First, you choose a template which sets the name of the scene.

![Add template scene modal](Images/add-template-scene.png){ width=50% }

Examples:

- Air condition heating
- Auto power save
- Smart curtain controller
- Motion Light

and many others

Every template has a short description about the processes it executes.

Scene parts:

![Template scene parts](Images/template-scene-parts.png){ width=50% }

| Part       | Description                                                            |
| ---------- | ---------------------------------------------------------------------- |
| Rooms      | Organize your scripts                                                  |
| Devices    | Any of your Shelly products that can be used for that particular scene |
| Parameters | Input values used to run with chosen settings (depends on template)    |

Scenes are allowed to be executed in specific intervals:

![Time interval](Images/time-interval.png){ width=50% }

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

var ac = deviceFactory.getDevice("x"); // Air conditioner
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature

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

Scene

- **Trigger** - time/schedule, sunrise/sunset, device state change (motion, door, power, temp).
- **Conditions** - time window (Active time), weekdays, thresholds, device state.
- **Actions** - turn ON/OFF, toggle, set dim level, run scene.

#### Functions

`init()` - Initialization of the scene. Happens once.

`when()` - Defines the condition under which the automation should run.

`doBlock()` - Triggers the action if `when()` is _true_.

### Custom Script Scene

![Open custom scene modal](Images/open-template-scene-modal.png)

In the text input you write a name for the scene.

![Custom scene modal](Images/custom-scene-modal.png){ width=50% }

After you press the _Add_ button you are taken to the script editor page. The functions are empty and you have to implement your own logic.

![Custom scene script editor](Images/custom-scene-script-editor.png){ width=50% }

### Manual Scene

![Open scene modal](Images/open-scene-modal.png)

We start with adding a condition (rule that must be true to run an action).
A Scene condition is the rule in the **when** part of a scene that decides if/when the scene should run
It is usually built from one or more checks, such as:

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

### Convert to a script

Scenes created through the UI can be converted to a script to add more complex logic (variables, loops, additional conditions).

> ✏️ Only scenes created via the UI can be converted, the rest (via a template or empty script) are directly converted to a script.

First, you select the scene you want to convert. Second, on the right menu you press this button _<>_. A button for converting appears.

![Convert a scene to a script](Images/convert-scene-to-script-button.png){ width=50% }

When you press it an alert for confirmation is displayed at the top of the screen.

![Confirm scene conversion](Images/confirm-scene-conversion.png)

> ⚠️ Cannot be converted back to a regular scene

# Script Structure

## What is a script

The script represents a _JavaScript_ program that runs on your Shelly environment to create custom automation.

With scripts you can do things like:

- React to events (power change, sensor value)
- Make logic like if/else, timers

The program contains 3 functions:

- `init()`
- `when()`
- `doBlock()`

### Functions

`init()`

This is the script’s initialization/startup block. It runs once when the script is started or when you added new things to the code. Its purpose is to prepare the automation before any logic is evaluated.

In _init()_ you typically:

- Define/load parameters (thresholds, IDs, limits) and validate them;
- Set initial state variables (flags, counters);
- Register triggers/event listeners (motion, input change, power/temperature threshold, repeated triggers);
- Set active time windows and scheduling behavior;
- Start timers/intervals for periodic checks or cooldowns;
- Do initial reads/sync (fetch current device states so the script starts consistently);

`when()`

Returns _true_ when the parameters meet a given condition/event.

`doBlock()`

Runs if the _when()_ block returned _true_.
_doBlock()_ triggers a defined action when the condition(s) is met.

### Properties of devices

#### Sensor

- .temperature – current temperature reading (read-only).
- .humidity – current humidity % (read-only).
- .lux/.illuminance – light level (read-only, if supported).
- .motion/.contact – motion detected / door open (read-only, model-dependent).

#### Light

- .on – light ON/OFF (read + write).
- .brightness/.level – dim level 0–100 (read + write, dimmers only).
- .color/.rgb/.temperature – color / white temp (read + write, bulbs only).

#### Relay

- .on – relay output state (read + write).
- .power – watts (read-only, if power metering).
- .energy/.kwh – accumulated energy (read-only, metering).

#### eMeter

- .power – instantaneous power (W) (read-only).
- .voltage – measured voltage (V) (read-only).
- .current – measured current (A) (read-only).
- .energy/.kwh – total energy (read-only).

### Relationship between init() and when()

**init()** sets the script up (registers triggers, active time, timers). Those triggers decide when the script should re-evaluate. When an event happens, the script evaluates **when()**. If **when()** returns _true_, then **doBlock()** runs and performs the actual actions (turn on/off, set values, delayed actions, etc.).

### Difference between init() and when()

**init()**: one-time initialization at script start/change. You configure “what to listen for” and prepare variables/state.
**when()**: the rule/condition check. It runs whenever the script is triggered and returns true/false (“should I act now?”).

### Script flow summary (init -> when -> doBlock)

1. **init()** (runs once at start/restart)

You “set the rules”: define parameters/variables, set Active time, and register triggers (motion, input change, temperature threshold, schedule, etc.).

2. **when()** (runs on each trigger)

The script checks your logic and returns true/false: “Are the conditions met right now?”.

3. **doBlock()** (runs only if _when()_ is true)

The script performs the actions: switch a relay, dim lights, start/stop AC, run a delayed command.

### Detailed description of scene triggering

Scenes are _event-driven_ - they execute when a trigger event happens, typically a state change (e.g., motion -> detected, door -> open/closed, relay -> on/off, temperature crosses a threshold).

#### How to prevent repetitions?

- The script does not loop and run the Scene constantly just because the condition remains true.
- If your conditions are true but nothing changes (no new event), the Scene will not trigger again.

#### Example

You have a trigger for a motion detection. The trigger detects a motion and the Scene is executed. While the motion stays detected it will not re-trigger repeatedly unless motion changes again

> 💡 If you want a Scene to run continuously, use a repeated trigger style automation.

#### Common errors in the scripts

- **Syntax/Parse errors** - missing brackets, commas, quotes -> script won’t start.
- **Runtime errors** - code starts, then crashes (calling a function on undefined).
- **Device/ID errors** - wrong device ID in deviceFactory.getDevice(...) -> device object missing.
- **Logic errors** - script runs but behaves wrong (thresholds, comparisons, OR/AND).
- **Timer/event issues** - too frequent triggers, loops, duplicated handlers.

When an error occurs, the UI displays a pop-up window with the error.

![Script page error window](Images/script-page-error-window.png)

#### How to prevent script errors

- **Validate IDs** - double-check each getDevice() ID exists and is online.
- **Guard against undefined** - before using properties, check the object/value exists.
- **Keep logic simple** - add clear min/max thresholds and avoid rapid toggling (use delays).
- **Do not use too many events** - use reasonable intervals; avoid infinite loops in triggers.
- **Test step-by-step** - start with logs, then add features gradually.

### Parameters and variables

You can have `params` block. This is where the scene/script stores user-editable settings in one place. You can change the values ​​of the parameters, both in the script editor and in the UI.

![Template scene - change parameters in UI](Images/template-scene-parameters.png){ width=50% }

When you create a **Template Scene** from the UI, the app generates a params object in the script editor:

```js
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

- **minTemp** and **maxTemp** are just named settings (labels) created by the template.
- You can reuse these same names anywhere in the script as params.minTemp and params.maxTemp instead of hard-coding numbers.

#### Why it helps

Change the value once in params, and the whole script updates automatically.
The script then reads these values in `when()` and `doBlock()`.

`Variables` are used to store and reuse values.

#### Why they matter:

- `Readability` - meaningful names make code easier to understand
- `Reuse` - avoid repeating the same value/device ID many times
- `State` - keep _memory_ (last temp, armed status, last run time)
- `Flexibility` - change one variable and the whole logic updates.

### Simple triggers

Simple Trigger = a script where you don’t declare any DeviceTrigger in init(). The engine evaluates only the when() condition, and when it becomes true (based on the chosen condition type), it runs doBlock().

Best for: straightforward rules (time-based, basic device state/threshold) without advanced trigger behavior (repeat/hold-off).

#### Example (Simple Trigger)

```javascript
// Turn AC OFF when room gets hot

const params = {
  maxTemp: 25,
};

var ac = deviceFactory.getDevice("x");
var temp = deviceFactory.getDevice("y");

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
}

function when() {
  return temp.temperature > params.maxTemp;
}

function doBlock() {
  ac.on = false;
}
```

#### Summary

This script is a Simple Trigger automation that turns the AC OFF when the room gets too hot.

- params.maxTemp sets the threshold (25°C).
- In init(), the scene is set to be active all day, every day (00:00 for 1439 minutes, days 1–7). No device triggers are declared here.
- when() is continuously evaluated; it becomes true when temp.temperature > 25.
- When true, doBlock() runs and executes ac.on = false.

# Script Templates

We use templates to create a script because they give a working starting point

Main benefits:

- `Faster setup` - no need to write everything from scratch.
- `Fewer mistakes` - structure, events, and timers are already correct.
- `Best practices included` - common patterns (overheat protection, delays, retries).
- `Easy to customize` - you usually only change a few values (device ID, temperature/power limits, timeouts).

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

# Script Editor

On this page you have 2 buttons:

![Script page buttons](Images/script-page-buttons.png){ width=50% }

- `Add` - creates a new script entry on the device, so you can name it and start editing/importing code
- `Save` - saves the current script (or any edits you made) so it is stored on the device/app

When you press the _Add_ button, a drop-down menu with entries appears.

![Script page drop-down menu](Images/script-page-drop-down.png)

You can add one of the following entries:

### Device

![Script page add device](Images/script-page-add-device.png){ width=50% }

You can filter your devices by room. The selection for both is made via a drop-down list. This creates a variable with an id that corresponds to the selected device.

```js
var device = deviceFactory.getDevice("x"); // Coffee
```

### Nested scene

![Script page add nested scene](Images/script-page-add-nested-scene.png){ width=50% }

This allows you to use scenes in the code. A variable for the scene is created.

```js
var doorSensorLightActivation = sceneFactory.getScene("x");
```

### Alarm

![Script page add alarm](Images/script-page-add-alarm.png){ width=50% }

Allows creating an alarm variable. To use an alarm, you must have created it.

```js
var alarm = sceneFactory.getAlarm("x");
```

### Group

![Script page add group](Images/script-page-add-group.png){ width=50% }

Adds a group (multiple devices combined together) variable.
Groups let you control multiple devices as one unit (all relays in “Living room lights”). In scripts, you create a group variable by referencing its _Group ID_:

```js
var relays = deviceFactory.getGroup(1);
```

#### Key points

- The group ID is an integer (1,2,3,...), unlike device IDs which are usually strings.
- A group contains devices of the same type (switches/relays), so one command (ON/OFF) applies consistently to all members.
- Use groups to avoid repeating the same action across many devices and keep scripts simpler.

### Condition

The condition type accepts two values ​​- _device_ or _time_

![Script page add device condition](Images/script-page-add-device-condition.png){ width=50% }

#### Device condition

First, you select a device. After that, a property. This table lists the main devices and their properties

| Device | Properties                                                                                                                                                                                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| button | battery, pressedLong, pressedOnce, pressedThreeTimes, pressedTwice                                                                                                                                                                                                 |
| emeter | add-on temperature, consumed,consumption, energy consumption, power consumed, power measured, voltage, turn on/off, toggle,                                                                                                                                        |
| light  | brightness, choosing color, choosing temperature, color, consumed, consumption, dim, double pressed, double pushed, energy, mode, on/off, power consumed, power consumption, temperature, toggle, add-on temperature, external sensor temperature, add-on humidity |
| relay  | power, connected, off, on, , pressedLong, pressed once, pressed three times, pressed twice, temperature, add-on humidity, connected, consumed, consumption, toggle, illumination                                                                                   |
| sensor | add-on temperature, battery, battery health, close, closed, connected, gas concentration, gas detected, humidity, illumination, motion detected, on/off, temperature, tilt, vibration detected, voltage value,                                                     |

Then a comparator (comparison operator) is used to check whether the condition meets a specified value in a certain format (in оur case is Celsius °C).

The property is watched as a _trigger_ or a _condition_

##### Property as a Trigger

Trigger is the event that starts an automation running. You can choose one of the following trigger cases:

- Condition (check)
- DeviceTrigger on any change (check)
- DeviceTrigger once with value (check)
- DeviceTrigger once with hold off (check, holdOff)
- Repeated DeviceTrigger (check)

The trigger is initialized in the _init()_ function. _when()_ checks whether the condition is met and returns _true/false_

##### Property as a Condition

Checks a specific device parameter and triggers an action only if it matches a rule.

##### Example with device condition

```js
var livingroomTemperature = deviceFactory.getDevice("x"); // Livingroom Temperature
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var device = deviceFactory.getDevice("z"); // Coffee

function init() {
  motionSensor.setTriggerOnce("motion");
  livingroomTemperature.setTriggerOnce("temperature == 25");
}

function when() {
  return (
    motionSensor.motion &&
    motionSensor.illuminance < 5.0 &&
    livingroomTemperature.temperature == 25
  );
}

function doBlock() {
  device.off = {
    value: false,
    delay: { wait: 1, unit: "seconds" },
    timeout: { wait: 2, unit: "minutes" },
  };
}
```

##### Summary

When motion is detected, and it is very dark (illuminance < 5), and the living room temperature is exactly 25°C, it turns the Coffee device ON after 1 second. It also sets a timeout of 2 minutes for that delayed command (if it can’t be applied in time, it is dropped).

##### How it works

- **init()** - sets one-time triggers for motion and for “temperature == 25”.
- **when()** - requires all 3 conditions to be true at once.
- **doBlock()** - uses device.off = false (so effectively ON) with delay/timeout.

#### Time condition

![Script page add time condition](Images/script-page-add-time-condition.png){ width=50% }

A Time condition is a built-in check that becomes true only when the current date/time matches the rule you set (time, date, weekdays, etc.). Possible time conditions are:

| Time condition                | Definition                                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Check DateTime (dateTime)     | Returns true when the current moment matches a date/time rule (can be a time window, weekdays, and can support advanced scheduling concepts) |
| Check Schedule (time, days)   | Returns true when the current time matches the given HH:MM and today is in the selected days list (e.g., weekdays)                           |
| Check SolarCondition (params) | Returns true when a configured solar/PV condition is met (used for PV surplus/self-consumption automations)                                  |
| Check Timer (minutes)         | Returns true after the specified minutes have elapsed (useful for delays/cooldowns)                                                          |

```js
function when() {
  return sceneUtils.checkDateTime(dateTime);
}
```

### Active time

Sets a _time window_ when an action is allowed to run. Outside the window, the action wont't execute.

You set an interval in which an action can be performed.
First, select a day(s) of the week using a checkbox.

> ⚠️ At least 1 day must be selected.

Then a start and end time interval is selected.

> ⚠️ The interval must be at least 1 minute.

Active time is initialized in the `init()` function.

> ⚠️ If you do not specify a time interval, the default one is used, which is (00:00 - 23:59), (Monday - Sunday).

### Solar condition

Adds a condition that can be used to decide when an action should run. Example - only when there is solar surplus / production is high (run boiler/heater only on surplus)

This is a sun event-based trigger using your location.

> ⚠️ Solar condition is a premium feature

#### Fields

- `Event` - what solar moment triggers it (sunrise or sunset)
- `Direction` - wheter it is _before_ or _after_ a given position of the sun
- `Time` - an offset from the event

This event is added to the _init_ block with its parameters

### Retrieving the IDs manually

#### Device ID

To interact with a specific device, you must first obtain its unique identifier, known as the **Device ID**. This ID is required for all device-specific operations.

![Retrieve Device ID](Images/get-device-id.png)

**Accessing the Device ID**
The Device ID can be retrieved through the Shelly Control web interface or in the script.

##### Via Web Interface

- Navigate to the **All Devices** tab in the Shelly Control dashboard.
- Select the desired device from the list.
- In the device detail panel (on the right side), locate the field labeled Device ID.
- Copy the value displayed. This is the unique identifier.

##### Usage Notes

- The Device ID is globally unique within your account.
- It remains constant unless the device is removed and re-added.
- Device IDs are case-sensitive and must be used exactly as returned.

#### Device ID from a Group

In Shelly Control, devices can be organized into logical groups to simplify management and access. To retrieve the unique identifier (Device ID) of a specific device within a group, follow the structured navigation flow described below.

![Retrieve Device ID from a Group](Images/get-device-id-group.png)
![Retrieve Device ID from a Group](Images/get-device-id-group-2.png)

##### Step-by-Step Access Flow

**1. Select a Group**
Navigate to the All Groups section in the Shelly Control interface. From the list of available groups, select the group that contains the target device. Each group represents a collection of devices logically grouped by location, function, or user-defined criteria.

**2. View Devices in the Group**
Once a group is selected, the interface displays all devices assigned to that group. Each device is represented by a card showing its name, status, and basic controls.

**3. Select a Device**
Click on the desired device within the group to open its detailed view. This action brings up the device-specific configuration panel, displayed on the right side of the interface.

**4. Access Device Settings**
Within the device detail panel, locate and open the Settings section. This area provides access to advanced configuration options, firmware details, network parameters, and system metadata.

**5. Locate the Device ID**
In the settings panel, locate the field labeled Device ID. This field contains the globally unique identifier for the selected device. The Device ID is required for all operations targeting this device.

##### Usage Notes

- Device IDs are case-sensitive and must be used exactly as displayed.
- The Device ID remains constant unless the device is removed and re-added to the system.
- Devices may also display additional identifiers such as MAC address, IP address, and model number, which can be useful for diagnostics.

#### Scene ID

To perform operations on a specific scene you must first obtain its unique identifier, referred to as the Scene ID. This identifier is required for all scene-related interactions.

![Retrieve Scene ID](Images/get-scene-id.png)

**Accessing the Scene ID**
Via Web Interface

- Navigate to the All Scenes tab in the Shelly Control dashboard.
- Locate and select the desired scene from the list of available scenes.
- In the scene detail panel (displayed on the right side), locate the field labeled Scene ID.
- Copy the value shown. This is the unique identifier.

**Usage Notes**

- The Scene ID is unique within your account and remains constant unless the scene is deleted and recreated.
- Scene IDs are case-sensitive and must be used exactly as returned.

# Groups

Groups are a way to combine multiple devices of the same type into a single control, so you can manage them together as one unit.

What they’re used for

- **One-tap control** - turn several lights/plugs/relays on or off at once
- **Organization** - “All kitchen lights”, “Upstairs heating”, “Outdoor sockets”
- **Automations** - use the group in Scenes so the same action applies to all members

> ⭐ In scripts, a group can be referenced by its integer Group ID

```javascript
deviceFactory.getGroup(1);
```

![Groups page](Images/groups-page.png)

The Groups page provides a centralized interface for viewing, organizing, and controlling all device groups. A group represents a collection of related device components—typically relays, lights, or other controllable outputs—bundled together for easier management.

The All Groups tab displays every group created across all rooms, regardless of device type or location.
A room selector (e.g., All rooms) allows filtering the list to show only groups belonging to a specific room.

### Group Cards

Each group is represented as a card containing:

- Group name
- Control buttons for the devices inside the group
- Power controls (ON/OFF)

### Actions

Two action buttons appear in the top‑right corner:

- **Add Group (+)**
  Opens the dialog for creating a new group, allowing you to name it and assign components.
- **Edit (pencil icon)**
  Enables editing existing groups, including renaming, reordering, or modifying their contents.

### Group creation

![Group creation - type](Images/add-group-type.png){ width=50% }

When you press the **+** button to create a new group, a dialog is opened. The first step in this process is _Group type_, where you define what kind of devices the group will contain.

In this step, the interface displays a set of available device categories. Only devices with similar functionality can be grouped together, ensuring consistent behavior and unified controls within the group.

- **Light** – for lighting devices such as bulbs, dimmers, or relay‑controlled lights
- **Roller** – for roller shutters, blinds, or shades
- **Relay** – for general‑purpose relays or switches
- **Thermostat** – for heating or climate‑control devices

![Group creation - devices](Images/add-group-devices.png){ width=50% }

In this step all devices that match the previously chosen type are displayed. You must choose which of these devices will be included in the new group.

Devices are organized by room, making it easy to locate them within the home layout. Each room section can be expanded or collapsed. You can select one or more devices that belong to the chosen group type.

Selected devices are counted and displayed at the top (e.g., Selected: 2).

![Group creation - room](Images/add-group-room.png){ width=50% }

In the third step you select the room where the new group will belong. Assigning a room helps organize groups within the home layout and ensures they appear in the correct location throughout Shelly Control.

The interface displays a list of all available rooms in the system.

**Purpose of Room Assignment**:

- Organizes the group within the home structure
- Ensures the group appears in the correct room dashboard
- Helps you quickly locate and control the group
- Keeps large installations structured and easy to navigate

![Group creation - details](Images/add-group-details.png){ width=50% }

The final step in the group‑creation process is _Details_, where you define the group’s name and visual appearance. This step finalizes how the group will be presented throughout Shelly Control.

**Group Name**
At the top of the screen, you enter the group name.
This name will appear in:

- The Groups page
- Room dashboards
- Scenes and automations
- Device lists (if the group is extracted as a device)

**Select Picture**
Below the name field, you choose an image that will visually represent the group.
The interface provides three categories of images:

- Uploaded Pictures - a section where you can add your own custom images.
- Default Pictures - a collection of predefined icons and room‑style images suitable for common group types
- Colors and Gradients - a set of simple color and gradient circles for users who prefer a minimalistic visual style

# Global variables

A Global variable is a named, persistent value that a script can use to store state and reuse information. Global variables allow your automation logic to _remember data_ even after the system restarts (e.g., power loss or reboot).

They are essential for maintaining context, tracking history, and implementing logic that depends on previous states.

## Purpose

Global variables are useful for a wide range of automation scenarios, including:

**State / memory tracking**
Examples:

- armed/unarmed mode
- last motion timestamp
- already executed today flag
- last known temperature

**Counters and statistics**
Examples:

- number of activations
- retry attempts
- daily usage counters

**Configuration values**
Examples:

- thresholds
- delays

**Debounce / cooldown logic**
Prevent repeated or rapid actions, such as ensuring an AC unit cannot be toggled again for 10 minutes.

## Usage

Global variables have two ways of working. You can read data or write data.

| Type of usage | Description                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------- |
| Get           | Reads the saved value and loads it into your script logic                                   |
| Set           | Writes or updates the stored value. If no value is provided, the variable becomes undefined |

![Global variable - GET](Images/global-variable-get.png){ width = 50% }

When you want to use a global variable to retrieve data, you call it in the following blocks:

- `When`
- `Do`
- `Else`

![Global variable - SET](Images/global-variable-set.png){ width = 50% }

When you want to use a global variable to write/update data, you call it in the following blocks:

- `Init`
- `When`
- `Do`
- `Else`

```javascript
function when() {
    return global.getTest &&
    global.setTest = 3;
}
```

> ⭐ Global variables are used to initialize values or update state as events occur.

### Initialization Behavior

When a global variable is first created, it is typically initialized in the init() block. This ensures the script starts with a predictable and safe default state.

A common best practice is:
If the variable is undefined, assign a default value in init():

- armed = false
- lastRun = 0

This prevents unexpected behavior caused by empty or uninitialized values and ensures consistent logic execution.

## Summary

A Global variable:

- Stores persistent state across script runs and device restarts
- Can be read or updated
- Works across all major script blocks (Init, When, Do, Else)
- Helps build reliable, stateful automations

# Virtual devices

A virtual device is a software-created device inside the Shelly Control. It has controls and states like a real device, but it’s used to represent and operate non-Shelly / 3rd‑party equipment from the same Shelly interface. This enables unified control of all your smart products, regardless of brand, in one app.

### What virtual devices are used for

- Add 3rd-party devices into Shelly Control as if they were native controls
- Use them in Scenes, Groups, and dashboards for consistent automation and organization

### Managing virtual devices

![Virtual components](Images/virtual-components.png){ width=75% }

The creation and configuration of virtual devices in Shelly Control is performed from the _All Devices_ page. This interface allows you to attach virtual components to any Shelly device that is currently online and connected to the cloud.

#### Selecting a device

You select a device from the all devices list that is online. Once a device is chosen, a configuration panel appears on the right side of the screen. This panel provides access to all available management options for that device.

#### Opening the components section

Inside the device panel, you navigate to the Components section.
This section displays all existing components associated with the selected device.

Each component can be:

- Enabled or disabled
- Edited (changing type‑specific settings)
- Deleted if no longer needed

#### Creating a new virtual component

A Virtual component is a device component that has no physical representation on the Shelly device, but can be created in the device’s interface and then updated by a script running on that device.

**What it is used for**

- Store or transfer data between scripts or script runs (e.g., computed values, states)
- Expose script logic as a usable control/state on the device’s home page/app (so automations can see it)

**Types you can create**:

- button
- number
- boolean
- text
- enum (depending on device).

At the bottom of the Components section, you can press **Create virtual component**.
Selecting this option opens a dedicated creation menu, where you choose the component type and configure its properties.
Virtual components created here become part of the device’s structure and behave like real controls. They can be used in:

- Scenes
- Groups
- Automations
- Dashboards

#### Virtual component - creation menu

![Creation menu - type](Images/creation-menu-types.png){ width=50% }

When you press **Create virtual component** a creation dialog opens. The first step in this dialog is selecting the type of virtual component that will be added to the device.
The interface presents a dropdown menu, where you can choose one of the supported component types:

**button** – a virtual push‑button that can be used to trigger actions or scenes
**number** – a numeric input field for values such as levels, thresholds, or counters
**boolean** – a true/false state, often used to represent toggles or binary conditions
**text** – a text field for storing or displaying string values
**enum** – a predefined list of selectable options, useful for mode selection or multi‑state logic

![Creation menu - settings](Images/creation-menu-settings.png){ width=50% }

After selecting the component type, you proceed to the Settings tab. This section defines the component’s identity and behavior. The available fields depend on the chosen type, but the general structure is consistent across all virtual components.
For a button virtual component, the following configuration options are available:

**Name**

A text field that specifies the name of the component.

**View**

Determines how the component will appear in the UI.

**Custom Icon URL**

Allows you to assign a custom icon by providing a direct URL to an image.
If set, the component will display the chosen icon instead of the default one, making it easier to visually identify in dashboards and device panels.

**Enable Event Log**

A toggle that controls whether interactions with this virtual component should be recorded in the event log.
When enabled, every press or state change will appear in the device’s history, which is useful for debugging or tracking automation behavior.

**Saving the Component**

Once all settings are configured, you finalize the creation by selecting **Save**.
The new virtual component is then added to the device’s Components list and becomes immediately available for use in:

- `Scenes`
- `Groups`
- `Automations`
- `Dashboards`

#### Creating a new group

A Group of virtual components is a named container that bundles multiple virtual components (button/number/boolean/text/enum) on the same Shelly device into one organized set.

**What it is used for**

- `Organization & UI` - only groups (and the components inside them) are shown on the device’s home page; components outside a group may not be visualized there.

- `One place for related logic` - keep all script-driven values/controls for a feature together (e.g., “Thermostat”, “Security”, “Energy”).

- `Optional “extract as device”` - you can expose the whole group as a device for easier control in the app.

Once virtual components have been created for a device, they can be organized into Groups.

![Groups of virtual compoents](Images/virtual-components-groups.png){ width=75% }

In the Groups tab, you see a list of all existing groups associated with the selected device. Each group displays:

- The group name
- The virtual component assigned to that group
- The current value or state of that component

This provides a clear, organized overview of all virtual components that are part of the device’s UI.

#### Group - creation menu

At the bottom of the Groups list, you can select **Create group**.

![Creation menu - virtual group](Images/create-virtual-group.png){ width=50% }

This opens a dialog where the you set the following values:

**Group Name**

At the top of the dialog, you specifie the group name.
A default name (e.g., group:205) is generated automatically, but it can be replaced with a more descriptive label such as _Lighting Controls_, _Thermostat_, or _Security Panel_.

**Selecting Virtual Components**

Below the name field, the dialog displays a list of all available virtual components created for the device.
Each component can be added to the group by selecting it from the list.
Examples shown in the interface include:

- Home/Away (location/boolean)
- myEnum (enum)
- myText (text)
- Test Virtual Button (button)
- myNumber (number)

You may select one or multiple components depending on how you want the group to function. If a needed component is not yet created, the dialog provides a shortcut:

**Create virtual component**

This opens the component creation workflow without leaving the group dialog.

**Extract Virtual Group as Device**

When you enable this optional toggle, the entire group is exposed as a device in Shelly Control. This makes the group easier to access from dashboards, Scenes, and the device list, especially when the group represents a functional feature (e.g., a thermostat, a mode selector, or a custom control panel).

**Saving the Group**

After selecting the components and configuring the options, you complete the process by pressing **Save**.
The new group is then added to the device’s Groups list and becomes visible on the device’s home page layout.

#### Filter All devices list

Once virtual devices have been created, they can be viewed directly from the All Devices page by applying the **Virtual Devices** filter. This allows you to quickly isolate and manage only the virtual devices.

![Filter virtual devices](Images/filter-virtual-devices.png){ width=75% }

**Applying the Virtual Devices Filter**

- Open the filter menu by selecting the filter icon located next to the search bar.
  The filter panel provides several filtering options for narrowing down the device list.
- Enable the Virtual Devices filter. When this option is selected, the device list is restricted to show only items classified as _Virtual Device_.
- The page updates automatically.
  Only virtual devices appear in the grid, each labeled with its name, current state, and standard device controls.

**Purpose of the Filter**

This helps you with:

- Quickly locate all virtual devices created through the Components and Groups workflows
- Manage or edit virtual devices without navigating through physical device entries
- Validate that newly created virtual groups or components have been successfully exposed as virtual devices
- Maintain a clean and organized overview

### Example

```js
// Automatically controls AC based on room temperature when Home/Away mode is active.

// Generated Parameters
const params = {
  maxTemp: 25,
  minTemp: 22,
};

var ac = deviceFactory.getDevice("x"); // Light
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature
var homeaway = deviceFactory.getDevice("z_200"); // homeAway - virtual variable

function init() {
  sceneUtils.setActiveTime({
    start: "00:00",
    duration: "1439",
    days: [1, 2, 3, 4, 5, 6, 7],
  });
  homeaway.setTriggerOnAnyChange("on");
  tempSensor.setRepeatedTrigger("temperature < " + params.minTemp);
  tempSensor.setRepeatedTrigger("temperature > " + params.maxTemp);
}

function when() {
  return (
    !homeaway.on ||
    (homeaway.on &&
      (tempSensor.temperature < params.minTemp ||
        tempSensor.temperature > params.maxTemp))
  );
}

function doBlock() {
  if (!homeaway.on) {
    ac.off = true;
    return;
  }
  if (tempSensor.temperature < params.minTemp) {
    ac.on = true;
  } else if (tempSensor.temperature > params.maxTemp) {
    ac.on = false;
  }
}
```

#### What this script does

This script automates the control of an air conditioner (AC) based on two factors:

- The current room temperature, measured by a temperature sensor
- The Home/Away virtual variable, which acts as a mode switch

The AC will operate only when Home/Away is ON. If Home/Away is OFF, the AC is forced OFF regardless of temperature.

When Home/Away is ON, the script keeps the room temperature within a defined range:

- If the temperature drops below minTemp, the AC turns ON
- If the temperature rises above maxTemp, the AC turns OFF

This creates a simple thermostat behavior that is active only when the user is at home.

**init()**

- Sets 24/7 active time
- Triggers on _homeaway.on_ changes
- Re-triggers when temperature crosses min/max

**when()**

Allows execution either when Away (to turn AC off) or when Home and temp is outside the band

**doBlock()**

Applies the correct command (Away -> off, Home -> temp-based on/off)

#### How the script works

1. Parameters

```javascript
const params = {
  maxTemp: 25,
  minTemp: 22,
};
```

These define the allowed temperature range. The AC should maintain the room between 22°C and 25°C.

2. Device References

```javascript
var ac = deviceFactory.getDevice("x");
var tempSensor = deviceFactory.getDevice("y");
var homeaway = deviceFactory.getDevice("z_200");
```

- **ac** – the device being controlled (AC)
- **tempSensor** – the temperature sensor providing readings
- **homeaway** – a virtual boolean variable representing Home/Away mode

3. init() – Setting Triggers and Active Time

```javascript
sceneUtils.setActiveTime({
  start: "00:00",
  duration: "1439",
  days: [1, 2, 3, 4, 5, 6, 7],
});
```

The script runs 24/7.

```javascript
homeaway.setTriggerOnAnyChange("on");
```

The script reacts immediately when Home/Away changes.

```javascript
tempSensor.setRepeatedTrigger("temperature < minTemp");
tempSensor.setRepeatedTrigger("temperature > maxTemp");
```

The script also triggers whenever the temperature goes outside the allowed range.

4. when() – Deciding Whether the Script Should Run

```javascript
return (
  !homeaway.on ||
  (homeaway.on &&
    (tempSensor.temperature < params.minTemp ||
      tempSensor.temperature > params.maxTemp))
);
```

The script runs in two situations:

- Home/Away is OFF -> AC must be turned off
- Home/Away is ON AND temperature is outside the allowed range -> AC must adjust

If Home/Away is ON and the temperature is within the range, the script does nothing.

5. doBlock() – Executing the Action

```javascript
if (!homeaway.on) {
  ac.off = true;
  return;
}
```

If Home/Away is OFF -> AC is forced OFF.

```javascript
if (tempSensor.temperature < params.minTemp) {
  ac.on = true;
} else if (tempSensor.temperature > params.maxTemp) {
  ac.on = false;
}
```

If Home/Away is ON:

- Too cold -> AC turns ON
- Too warm -> AC turns OFF

# Actions

Actions are the **DO** part of an automation: they define what the system should execute after the conditions in when() are met. In the Script editor, actions are generated into the doBlock() function and are executed in the order you add them.

Actions can either set device fields (device actions) or call helper methods (scene/notification actions)

Has 3 condition types

| Action type  | Contains                                                                             |
| ------------ | ------------------------------------------------------------------------------------ |
| Device       | You choose a device and actions to apply to it (on, off)                             |
| Notification | Could be activity log or alexa notification                                          |
| Scene        | You choose a scene and apply scene actions - disable, enable, runDo, toggle, trigger |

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

# Triggers and conditions

### setTriggerOnce

This is the most common setting. The action triggers only at the exact moment the condition is first met.

#### How it works

If you set a trigger for "Power > 50W," the scene fires once when the power jumps from 40W to 60W. It will not fire again as long as the power stays above 50W.

#### Reset

To trigger again, the value must first fall below the threshold and then cross it again.

#### Best for

Notifications (e.g., "Washing machine finished") or turning on a light when you enter a room.

### setTriggerOnAnyChange

This triggers the action every single time the device sends a new data update, provided the value is within your specified range.

#### How it works

If your trigger is "Temp > 25°C," and the sensor reports 25.1, then 25.2, then 25.3, the action will fire three times.

#### Best for

Synchronizing devices (e.g., keeping a Dimmer at the same brightness level as another light) or logging data to an external service.

### setRepeatedTrigger

This is a timer-based check. Once the condition is met, Shelly will re-run the action every minute.

#### How it works

If "Humidity > 70%" is met, it triggers the action now, then again in 60 seconds, then again in 120 seconds, as long as it stays above 70%.

#### Best for

Safety backups or "persistent" states (e.g., sending a reminder every minute if the garage door is still open).

### setTriggerWithHoldOff

This adds a "verification period" to your trigger. It is usually found under the "Condition is valid" time setting.

#### How it works

The condition must remain true for a specific amount of time (e.g., 30 seconds) before the action fires. If the value dips below the threshold for even a second during that window, the timer resets.

#### Best for

Preventing "false starts" (e.g., don't turn on the AC just because the temperature spiked for 5 seconds due to a nearby oven).

### setCondition

This refers to the logical requirement you've set (the "IF" statement).

#### How it works

It defines the logical rule (a boolean expression) that a trigger will evaluate, e.g. "temperature >25", "power >2000", "input == true". By itself it doesn’t schedule anything - it is the IF part. The chosen trigger type (Once, Repeatedly, On any change, Hold-off) decides when that condition causes actions to run.

#### Best for

Creating clear automation rules, thresholds, and multi-part logic (AND/OR) that you can reuse with different trigger behaviors.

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

The script is active between 18:00 and 06:00 (720 min), every day. If motion is detected and illuminance < 50 -> turns the light ON. When the sensor reports noMotion -> turns the light OFF.

### How it works

- **params.illuminanceValue** sets the darkness threshold (50).
- **init()**:
  - _setTriggerOnAnyChange("motion")_ reacts to motion state changes
  - _setRepeatedTrigger("illuminance < 50")_ keeps triggering while it is dark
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

var ac = deviceFactory.getDevice("x"); // Air conditioner
var tempSensor = deviceFactory.getDevice("y"); //Livingroom Temperature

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

- If room temperature < 22°C -> sets AC ON.
- If room temperature > 25°C -> sets AC OFF.

### How it works

- **params** - defines thresholds:
  - minTemp=22
  - maxTemp=25
- **init()** - enables _Active time_ and sets repeated triggers whenever temperature goes below/above the limits, so the automation re-evaluates automatically.
- **when()** - returns true if temp is outside the limits (below min OR above max).
- **doBlock()** - applies the action depending on which limit was crossed.

# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

("The script you provided is invalid.") - Script can’t be parsed/compiled (syntax/structure error). It won’t start.

```javascript
if (temp > 25   // closing bracket is missing
{
  ac.on = true;
}
```

("A required device with id '${deviceId}' is missing.") - A referenced deviceId isn’t found/paired/accessible; automation can’t bind to it.

```javascript
deviceFactory.getDevice("BAD_ID_123");
```

("Device command '${deviceName}.${field}' is invalid.") - You tried to write a non-existent/unsupported field (e.g., deviceName.field).

```javascript
ac.power = 1; // trying to command a field that doesn’t exist
```

("Device check '${deviceName}.${field}' is invalid.") - You tried to read/check a non-existent/unsupported field in when().

```javascript
return tempSensor.tempC > 25; // field name wrong; should be temperature
```

("Field '${deviceName}.${field}' is read-only and cannot be used in a command.") - Field is status-only; can’t be assigned (command).

```javascript
ac.temperature = 23; // status field, not commandable
```

("Field '${deviceName}.${field}' is write-only and cannot be used in a check.") - Field can be set but not read back; can’t be used in conditions.

_Checking a command field in when() instead of using a trigger/event._

("Type mismatch for assignment '${deviceName}.${field}': expected ${expectedType} but got ${actualType}.") - Wrong data type assigned (e.g., string instead of boolean/number).

```javascript
ac.on = "true"; // string - expected boolean
```

("Utility command '${method}' does not exist.") - Utility method name doesn’t exist (typo/unsupported).

```javascript
sceneUtils.setActiveTimes(...)  // typo; method name wrong; should be setActiveTime
```

("DeviceTrigger declaration '${deviceName}.${method}' does not exist.") - Trigger method in init() is invalid/unknown.

```javascript
tempSensor.setTriggerOnce("temperature > 25"); // method not supported on that object
```

("Invalid check '${field}' in trigger declaration '${deviceName}.${method}'.") - Trigger references an invalid field for that trigger type.

```javascript
tempSensor.setRepeatedTrigger("on == true"); // temp sensor has no “on”
```

("Scene device commands exceed the max limit: ${commands}/${limit}") - You exceeded the max allowed device commands in one scene/script.

_One scene sets On/Off/brightness for too many devices (e.g., 60+) in one run._

("Error during js run: ") - Runtime error while executing (undefined, null, exception). Script stops/fails.

```javascript
return tempSensor.temperature.toFixed(1) > 25; // when temperature is null -> exception
```

("Failed to convert scene") - Scene -> script conversion couldn’t map something unsupported.

_Scene uses UI-only features (some notifications/solar logic) that can’t map to script._

("DeviceTrigger set in init is different from when block") - Trigger configured in init() doesn’t match logic expected in when().

init() triggers

```javascript
temperature > 25;
```

but when() checks

```javascript
humidity > 70;
```

("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them."); - Sunrise/sunset (solar) conditions require Premium.

_Adding a Solar condition on a non-Premium account._

# Scripting execution environment

## Overview

The scripting functionality in Shelly Control operates within a fully isolated cloud‑based JavaScript Sandbox environment. Scripts are never executed on the physical devices themselves. Instead, the platform provides the script with a complete snapshot of the current state of all devices. After processing this data, the script produces an output file containing a list of commands that must be executed. Once the script finishes running, these commands are delivered to the respective devices by the system.
This model ensures predictable behavior, strict isolation, and a secure execution flow that prevents scripts from directly interacting with devices or the underlying infrastructure during runtime.

## Execution Model

The execution process follows a controlled and deterministic sequence:

- The platform collects the current state of all devices and provides it to the script as input.
- The script runs in the cloud Sandbox and processes the provided state data.
- The script generates a structured set of commands based on its logic.
- After execution completes, the system sends the generated commands to the devices.
- At no point during execution does the script have direct access to devices or device APIs.

Scripts do not run on devices, cannot query devices during execution, and cannot modify device state directly. All device interactions occur only after the script has completed and the command file has been processed by the platform.

## Sandbox Environment

All scripts execute inside a strictly controlled Sandbox designed to ensure security, stability, and resource fairness. The Sandbox isolates scripts from the underlying system and enforces a set of restrictions that limit what a script can access or perform.

### Environment Restrictions

The following limitations apply to all scripts:

- **No filesystem access**
  Scripts cannot read, write, or modify files in any form.

- **No network access**
  Scripts cannot send HTTP requests, open sockets, or communicate with external services.

- **No access to external processes**
  Scripts cannot manage or interact with system processes or threads.

- **No direct device access**
  Scripts cannot communicate with devices during execution. All device interactions occur only through the generated command file after execution ends.

- **Resource usage limits**
  The Sandbox enforces strict limits on CPU time, memory consumption, and execution behavior.
  These restrictions ensure that scripts remain deterministic, safe, and isolated from the system and external environment.

- **No dynamic code loading**
  Scripts cannot load, import, evaluate, or generate executable code at runtime. Features such as _import{}_ or any mechanism that introduces new code during execution are strictly prohibited to ensure secure behavior.

### Automatic Termination Conditions

To maintain system stability and prevent mistreatment, the Sandbox continuously monitors script behavior. A script will be automatically terminated if it violates any of the enforced limits:

- **Execution Time Limit**
  If a script exceeds the maximum allowed execution time (100 ms) - for example, due to an infinite loop or excessively long computation - the Sandbox immediately stops its execution.

- **Memory Usage Limit**
  If a script allocates more memory than the permitted threshold, the Sandbox terminates it to prevent resource exhaustion.

- **Infinite Loops and Infinite Recursion**
  Scripts that enter infinite loops or infinite recursive calls are automatically detected and terminated once they exceed the execution time or recursion depth limits.

- **Uncontrolled or Excessive Resource Consumption**
  If a script behaves unpredictably, attempts to consume more CPU or memory, or otherwise exceeds safe operational boundaries, the Sandbox forcibly terminates it.

- **Script Disabling**
  If a script fails only once, violates Sandbox restrictions, or behaves in a way that threatens system stability, the platform may automatically disable it. A disabled script will not run again until manually re‑enabled by the user. This mechanism prevents problematic scripts from repeatedly causing failures or consuming resources.

### Controlled Execution Environment

The scripting engine is designed to ensure that all scripts run in a predictable, isolated, and secure environment. The Sandbox enforces strict boundaries around what scripts can do, how long they can run, and how many resources they can consume. This guarantees that user‑defined logic cannot interfere with system operations, device performance, or platform stability.

#

#
