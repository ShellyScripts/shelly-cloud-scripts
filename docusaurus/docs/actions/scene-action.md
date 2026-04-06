---
sidebar_position: 4
---

# Scene Action

Scene Actions allow one Scene to control another. Instead of interacting with devices directly, these actions manipulate the state, execution, or behavior of a Scene itself. They are essential for building modular, reusable, and maintainable automations.

They let you:

- Start a Scene manually.
- Enable or disable a Scene dynamically.
- Build complex automation without duplicating logic.

Scene Actions turn your automation system into a flexible, programmable environment where Scenes can coordinate with each other.

## Where Scene Actions are used

When a scene reference is stored in a variable, it can be accessed and controled directly from other scripts. This allows to enable, disable, or modify the scene.

```js
var weekendCoffeeRoutine = Shelly.getScene("x");

weekendCoffeeRoutine.enable();
```

In this case, **weekendCoffeeRoutine** becomes a direct reference to a scene.

## Available Scene Actions

Each action affects the Scene in a different way. Below is a complete explanation of what each one does and when to use it.

#### 1. Enable

**Purpose** - `enable()` allows the Scene to run normally when its triggers occur.

When a Scene is enabled:

- All its triggers become active.
- If a trigger condition is met, the Scene will execute.
- It behaves as if you manually turned it **ON**.

**Use cases:**

- Activating **Night Mode** scenes at sunset.
- Enabling security automations when leaving home.
- Turning on scheduled routines only during certain periods.

#### 2. Disable

**Purpose** - `disable()` prevents the Scene from running, even if its triggers occur.

When a Scene is disabled:

- The Scene will not react to triggers.
- It will not execute until re-enabled.
- It is effectively pause.

**Use cases:**

- Disabling heating/cooling routines when windows are open.
- Preventing motion-based lighting during a party.
- Turning off all automations while performing maintenance.

#### 3. Toggle

**Purpose** - `toggle()` switches the Scene between enabled and disabled states.

If the Scene is **enabled** -> it becomes **disabled**.
If the Scene is **disabled** -> it becomes **enabled**.

**Use cases:**

- Toggle a device group of scenes.
- A **master switch** Scene that changes automation modes.
- Quick mode switching without writing separate enable/disable logic.

#### 4. Trigger

**Purpose** - `trigger()` fires the Scene as if its trigger conditions were met.

It executes the Scene exactly as if the trigger happened naturally.

**Use cases:**

- Creating a **chain reaction** of automations.
- Triggering a Scene from a script.

#### 5. Run Do

**Purpose** - `runDo()` ignores triggers and conditions entirely.

This is different from **trigger()**:

- **trigger()** simulates the trigger event.
- **runDo()** directly runs the action block.

**Use cases:**

- Reusing the same action logic from multiple Scenes.
- Running a Scene's actions without repeating its conditions.

#### 6. Is fulfilled

**Purpose** - `isFulfilled()` evaluates whether the Scene’s conditions are currently met. This method is not an action because it does not start, modify, or affect the Scene. Instead, it performs a logical check and returns:

- **true** - If all conditions of the Scene are satisfied at this moment.
- **false** - If one or more conditions are not satisfied.

## Creation through the UI

You press **Snippets**, then choose **Action**, and select the **Scene** tab. The interface displays the available operations, allowing you to enable, disable, trigger, or otherwise control another scene. In this example, the scene **weekendCoffeeRoutine** is selected, and the preview shows how the chosen action looks like.

<img src="/img/actions/script-page-add-scene-action.png" alt="Script page add scene action" width="600" />
