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
