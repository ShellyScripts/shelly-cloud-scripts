# Script Structure

## What is a script

The script represents a _JavaScript_ program that runs on the Shelly device (or in your Shelly environment) to create custom automation.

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

You can create a script in 3 different ways

1. `Create with your own name`

You start a blank script, name it, then write/paste your code. Best for custom logic and advanced automations.

2. `Use a template`

Pick a ready-made example and adjust values. Fastest way to get a working baseline.

3. `Convert a Scene to a script`

The app generates a script from an existing scene, so you can extend it with more complex logic (variables, loops, extra conditions).
