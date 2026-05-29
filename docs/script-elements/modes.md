---
sidebar_position: 8
id: modes
title: Modes
sidebar_label: Modes
---

A **mode** is a named state that represents the current automation context for a user — for example, `"Home"`, `"Away"`, `"Night"` or `"Vacation"`. Exactly one mode is active at a time. Scripts can:

- gate individual triggers on a specific mode, so a trigger only fires when that mode is active;
- switch the current mode from inside a handler with `Shelly.setMode(name)`.

Modes are useful when several automations share the same triggers but should behave differently depending on whether you are at home, away or asleep.

:::note
Modes themselves (create, rename, delete) are managed outside the script. Scripts only **reference** modes by name and **switch** the active one. A script that references an unknown mode name fails validation when saved.
:::

## Creating and managing modes from the UI

A mode is **global, per-user state** — it belongs to your account, not to any single scene. Exactly one mode is **current** at any time, and that one value is shared across all of your scenes: changing it affects every script that gates its triggers on a mode. Modes are created, listed and switched from the **Manage Modes** panel, independently of which scene you happen to have open.

Four modes — **Home**, **Away**, **Night** and **Vacation** — exist by default for every user. You can add your own on top of these. The system defaults are always available and cannot be renamed or deleted.

### Listing modes and setting the current one

The **Manage Modes** panel lists every mode available to you: the built‑in defaults together with any you have created. Each entry has a **Set current** button. Pressing it makes that mode the current one for your account — and because only one mode can be current at a time, the previously current mode is automatically cleared. The current mode stays in effect until you switch to another, either here or from a script via `Shelly.setMode`.

<img src="/img/modes/manage-modes.png" alt="Manage Modes panel listing the available modes, each with a Set current button" width="600"/>

### Creating a mode

Adding a mode opens the **Add Mode** dialog. Give it a name (for example, `Morning`); names must be unique. Optionally enable **Set as current mode** to make it current as soon as it is created. Press **Create mode** to save it — the new mode then appears in the Manage Modes list and can be referenced by name from any script.

<img src="/img/modes/add-mode.png" alt="Add Mode dialog with a name field and Set as current mode toggle" width="600"/>

### How scenes use the global mode

Modes are not assigned to a scene. Instead, a scene's trigger **references** a mode by name, and that trigger is evaluated only while that mode is the current global one. The **Mode** field shown in a scene (`None` when the trigger is not gated by any mode) simply points at the shared global state — it does not create, own or change a mode. Setting the current mode is always a global action.

<img src="/img/modes/scene-mode-selector.png" alt="Scene view showing the Mode field referencing the global mode" width="300"/>

:::tip
Create your modes first, then reference them in scripts. A name passed to `Shelly.setTrigger`'s `mode` option or to `Shelly.setMode` must match an existing mode exactly, or the script fails validation when saved.
:::

## Gating a trigger with a mode

Set the `mode` option on `Shelly.setTrigger` to restrict a trigger to a specific mode. When the trigger condition is met, the handler runs only if the user's current mode equals the configured name. If the mode does not match, the trigger is skipped silently.

```js
var motion = Shelly.getDevice("x");
var alarm = Shelly.getAlarm("y");

// Motion detection only raises the alarm when the user is in "Home" mode.
Shelly.setTrigger({
  type: "once",
  device: motion,
  property: "motion",
  mode: "Home"
}, () => alarm.enable());
```

The `mode` option is available on every trigger type supported by `Shelly.setTrigger`: `anyChange`, `once`, `holdOff`, `repeated`, `schedule`, `timer`, `datetime`, `solar` and `manual`.

## Switching the current mode

Use `Shelly.setMode(name)` from inside a handler to make a different mode active. Other scenes that gate their triggers on `mode` will see the new value the next time they evaluate.

```js
var button = Shelly.getDevice("x");

Shelly.setTriggerOnce(button, "pressed", () => Shelly.setMode("Night"));
```

`Shelly.setMode` is an action — it runs as part of the script's action block, the same way notifications and device commands do.

:::info
- The mode name passed to `Shelly.setMode` must already exist for the user. If it doesn't, the call is ignored and a warning is logged.
- Switching modes does not retroactively re-evaluate triggers that have already been skipped — it only affects future evaluations.
:::

## When to use modes

- **Same triggers, different context** — one motion sensor should turn on lights at home, but raise an alarm when away.
- **Time‑of‑day routines that you also want to override manually** — a `"Night"` mode that you can switch on early with a button press, instead of waiting for a schedule.
- **Coordinating multiple scenes** — one scene flips the mode and several other scenes adjust their behavior accordingly without each one needing its own button or schedule.

See the full reference for **[`Shelly.setTrigger`](https://shellyscripts.github.io/shelly-cloud-scripts/appendix/api-reference#shellysettriggeroptions-handler)** and **[`Shelly.setMode`](https://shellyscripts.github.io/shelly-cloud-scripts/appendix/api-reference#shellysetmodename)**.
