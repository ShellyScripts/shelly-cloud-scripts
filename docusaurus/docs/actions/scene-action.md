---
sidebar_position: 4
---

# Scene Action

Scene Actions allow one Scene to control another. Instead of interacting with devices directly, these actions manipulate the state, execution or behavior of a Scene itself. They are essential for building modular, reusable and maintainable automations.

They let you:

- Start a Scene manually.
- Enable or disable a Scene dynamically.
- Build complex automation without duplicating logic.

Scene Actions turn your automation system into a flexible, programmable environment where Scenes can coordinate with each other.

## Where Scene Actions are used

When a scene reference is stored in a variable, it can be accessed and controled directly from other scripts. This allows to enable, disable or modify the scene.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.enable();
```

In this case, **weekendCoffeeRoutine** becomes a direct reference to a scene.

## Available Scene Actions

Each action affects the Scene in a different way. Below is a complete explanation of what each one does and when to use it.

### Enable

- **Purpose** - `enable()` allows the Scene to run normally when its triggers occur. If a trigger condition is met, the Scene will execute.
- **Use case:**
  - Enabling security automations when leaving home.

### Disable

- **Purpose** - `disable()` prevents the Scene from running, even if its triggers occur. It will not execute until re-enabled.
- **Use case:**
  - Disabling heating/cooling routines when windows are open.

### Toggle

- **Purpose** - `toggle()` switches the Scene between enabled and disabled states.
    - If the Scene is **enabled** -> it becomes **disabled**.
    - If the Scene is **disabled** -> it becomes **enabled**.
- **Use case:**
  - Toggle a device group of scenes.

### Trigger

- **Purpose** - `trigger()` fires the Scene as if its trigger conditions were met. It executes the Scene exactly as if the trigger happened naturally.
- **Use case:**
  - Triggering a Scene from a script.

### Run Do

- **Purpose** - `runDo()` ignores triggers entirely. 
- **Use case:**
  - Reusing the same action logic from multiple Scenes.

:::note
This is different from **trigger()**:

- **trigger()** simulates the trigger event.
- **runDo()** directly runs the action block.
:::

For creation through the UI, see this **[page](https://docs.sp.infn.dev/ui-and-snippets/script-editor/snippets/#scene-action)**.
