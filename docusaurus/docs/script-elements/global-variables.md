---
sidebar_position: 10
---

# Global Variables

Global Variables are named, persistent values that scripts use to store state and reuse information. They allow automation logic to remember data across script runs which makes them essential for maintaining context, tracking history, and implementing logic that depends on previous states.

:::info
Global Variables are shared across all scripts and are stored in the cloud, allowing different automations to read and update the same state consistently.
:::

## Example

The script registers a one‑time trigger that fires when the TV’s o1On property becomes true. Each time this event occurs, a global counter is incremented. On the first activation, the microwave is turned on. On the second activation, the microwave is turned off and the counter is reset to 0. This creates a simple toggle behavior.

```js title="tv-microwave-global-var.js" file=../scripts/tv-microwave-global-var.js

```

## How Global Variables work

Global Variables support 2 fundamental operations:

### Reading (Get)

Retrieves the stored value so it can be used in script logic.

```js
var condition = global.test <= 17; // read the value
```

### Writing (Set)

Creates, updates, or clears the stored value.

```js
global.test = 17; // set a value
```

Global Variables are typically used to initialize values or update state as events occur.

In the dialog for adding a global variable, you can choose how the variable will be used.

- When set to **Get**, the dialog allows you to retrieve the current value of the global variable inside the selected block.
- Switching to **Set** lets you assign a new value to that global variable.

Once a global variable has been created, it can be freely used in the script. You can retrieve its current value, or assign a new value. Initialization occurs only once and cannot be repeated during script execution.

:::note
**Global Variables** are not accessed through `Shelly.getDevice()` like regular devices.  
They are always referenced directly via the `global` object (`global.<name>`).
:::

## Initialization behavior

When a global variable is first created, it is initialized directly at the top level of the script. This ensures the script starts with a predictable and safe default state.
A common best practice is to check whether the variable is undefined and assign a default value:

- `global.armed = false`.
- `global.lastRun = 0`.

## When to use Global Variables

Global Variables are useful in a wide range of automation scenarios, including:

#### State and memory tracking

- armed/unarmed mode.
- Last motion timestamp.
- Already executed flag.
- Last known temperature.

#### Counters and statistics

- Number of activations.
- Daily usage counters.

#### Configuration values

- Thresholds.
- Delays.

#### Cooldown Logic

Used to prevent rapid or repeated actions, for example:

- Ensuring an AC cannot be toggled again for 10 minutes.

## More examples

- **[Turn on RGB light](https://docs.sp.infn.dev/examples/global-variables/example-light/)**
- **[Motion in darkness](https://docs.sp.infn.dev/examples/global-variables/example-motion)**
- **[Increment counter](https://docs.sp.infn.dev/examples/global-variables/example-button-press)**
- **[Washing machine monitor](https://docs.sp.infn.dev/examples/global-variables/washing-machine-monitor)**
- **[Every other wednesday](https://docs.sp.infn.dev/examples/global-variables/every-other-wednesday)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#global-variables)**.

<!-- <img src="/img/global-variables/global-variable-get.png" alt="Get the global variable" width="600" />
<img src="/img/global-variables/global-variable-set.png" alt="Set the global variable" width="600" />
<img src="/img/global-variables/global-variable-new.png" alt="Create a new global variable" width="600" /> -->
