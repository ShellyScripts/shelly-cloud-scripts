---
sidebar_position: 1
---

# Global variables

A Global variable is a named, persistent value that a script can use to store state and reuse information. Global variables allow your automation logic to _remember data_ even after the system restarts (e.g., power loss or reboot).

They are essential for maintaining context, tracking history, and implementing logic that depends on previous states.

## Usage

Global variables have two ways of working. You can read data or write data.

| Type of usage | Description                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------- |
| Get           | Reads the saved value and loads it into your script logic                                   |
| Set           | Writes or updates the stored value. If no value is provided, the variable becomes undefined |

<img src="/img/global-variables/global-variable-get.png" alt="Global variable - GET" width="600" />

<!-- ![Global variable - GET](images/global-variable-get.png) -->

When you want to use a global variable to retrieve data, you call it in the following blocks:

- `When`
- `Do`
- `Else`

<img src="/img/global-variables/global-variable-set.png" alt="Global variable - SET" width="600" />

<!-- ![Global variable - SET](images/global-variable-set.png) -->

When you want to use a global variable to write/update data, you call it in the following blocks:

- `Init`
- `When`
- `Do`
- `Else`

```js
function init() {
  global.test = 5; // set a value to test
}
```

```js
function when() {
  return global.test <= 5; // get the value of test
}
```

> ⭐ Global variables are used to initialize values or update state as events occur.

### Initialization Behavior

When a global variable is first created, it is typically initialized in the init() block. This ensures the script starts with a predictable and safe default state.

A common best practice is:
If the variable is undefined, assign a default value in init():

- global.armed = false
- global.lastRun = 0

This prevents unexpected behavior caused by empty or uninitialized values and ensures consistent logic execution.

> ⭐ Global variables are shared across all scripts, allowing them to access and modify the same state.
