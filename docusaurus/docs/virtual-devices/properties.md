---
sidebar_position: 3
id: properties
title: Virtual devices properties
sidebar_label: Properties
---

Virtual device properties are the fields a virtual device exposes. They define what you can read in conditions and what you can set in actions.

| **Virtual device** | **Common properties** |
| ------------------ | --------------------- |
| `textGroup`        | text                  |
| `enumGroup`        | enum                  |
| `numberGroup`      | number                |
| `boolean`          | true, false           |

Virtual devices expose different types of properties depending on their group type. These properties define what values the device can store, how automations can read them, and what scripts can set or update.
Below is an overview of each property type and its purpose.

#### 1. Text property (text)

A text property stores a string value (sequence of characters).
Typical uses:

- Displaying script‑generated messages.
- Storing names, or status descriptions.
- Passing information between scenes (**"Door opened", "Night mode active", "Temperature high"**).

#### 2. Enum property (enum)

An enum property stores one value from a predefined list of options.
These options are configured when creating the virtual device.
Typical uses:

- Mode selectors (e.g., Home, Away, Vacation).
- Multi‑state logic (e.g., Low, Medium, High).
- Structured choices where only valid predefined states are allowed (**option_1, option_2, option_n**).

#### 3. Number property (number)

A number property stores a numeric value (integer or decimal).
Typical uses:

- Counters (e.g., number of events, retries, cycles).
- Thresholds or limits used in scripts.
- Storing calculated values such as averages or timers (**0, 17, 3.14**).

#### 4. Boolean property (true / false)

A boolean property represents a simple **ON/OFF** or **yes/no** state.
Typical uses:

- Flags such as (armed, enabled, disabled).
- Simple logic switches used by scenes

```js
var textgroup = deviceFactory.getDevice("x"); // textGroup
var enumgroup = deviceFactory.getDevice("y"); // enumGroup
var numbergroup = deviceFactory.getDevice("z"); // numberGroup
var boolean = deviceFactory.getDevice("m"); // booleanGroup

function doBlock() {
  textgroup.mytext = "Text";
  enumgroup.myenum = option_1;
  numbergroup.mynumber = 17;
  boolean.trueFalse = true;
}
```

### Adding a property

The process of assigning a property to a virtual device is performed through a dialog window. This dialog provides an interface that allows you to select the device, choose a property for it, and define the value that should be applied when the action is executed.

<img src="/img/virtual-devices/add-action-properties.png" alt="Add condition" width="600" />
