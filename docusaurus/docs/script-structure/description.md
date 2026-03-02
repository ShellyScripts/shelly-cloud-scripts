---
sidebar_position: 2
id: description
title: Detailed description of scene triggering
sidebar_label: Scene Triggering
---

A **Scene** is an event-driven automation that executes when a trigger event occurs, typically a device state change (motion detected, door opened/closed, relay toggled, temperature crossing a threshold). This page explains how **Scene Triggering** works, how to avoid unwanted repetitions, common error types, and practical strategies to make scene scripts stable.

---

## How scenes are triggered

Scenes run in response to events registered during initialization or by the trigger configuration.

**Typical trigger types:**

- **State change** - Sensor or input changes value.
  - `motion = false -> true`
- **Threshold crossing** - Numeric value crosses a configured limit
  - `temperature > 30`
- **Schedule** - Time-based triggers or recurring timers.

When an event occurs, the script evaluates the scene’s condition logic and decides whether to execute the action block.

---

## Preventing repeated executions

**Scenes** do not continuously loop just because a condition remains true. They are event-driven: if the condition stays unchanged, the scene will not re-trigger until a new event occurs.

- **Single-event behavior** - A trigger fires when the observed state changes.

  > 💡 Continuous true state does not cause repeated triggers.

- **Repeated triggers** - Use explicit repeated triggers or timers when continuous execution is required.
- **Cooldowns** - Implement time-based guards to avoid rapid re-triggering.

#### Example

A motion sensor triggers a scene when motion becomes detected. While motion remains detected, the scene will not re-run until motion changes state again `(true -> false -> true)`.

> ✏️ For continuous behavior, combine a repeating timer with a state check inside the action block.

---

## Common error categories

- **Syntax / parse errors** - Missing brackets, commas, or quotes prevent the script from starting.
- **Runtime errors** - Code executes then crashes (for example, calling a method on undefined).
- **Device / ID errors** - Incorrect device IDs in `getDevice(...)` return no device object.
- **Logic errors** - Conditions or boolean logic (AND/OR) are incorrect, producing unexpected behavior.
- **Timer / event issues** - Duplicated handlers, infinite loops, or overly frequent triggers cause instability.

When an error occurs, the UI shows an error dialog with the stack trace and line number to help debugging.
<img src="/img/script-structure/script-page-error-window.png" alt="Script page error window"/>

---

## How to prevent script errors

- **Validate device IDs** - Confirm each ID exists and the device is reachable.
- **Guard against undefined** - Check objects and properties before use.
- **Keep logic explicit** - Prefer clear comparisons and named boolean variables over nested expressions.
- **Avoid duplicated listeners** - Ensure `init()` does not register the same handler multiple times.
- **Test incrementally** - Add logging and verify each step before adding complexity.

For more information, see the **[Troubleshooting](/docs/script-env/troubleshooting.md)** page.

---

## Runtime flow and trigger lifecycle

**1. Initialization** - Scene registers triggers and prepares state.

**2. Event occurs** - A registered trigger fires (state change, threshold, schedule).

**3. Condition evaluation** - Scene checks its conditions; if true, it proceeds.

**4. Action execution** - Scene performs commands, updates state.

**5. Post-action** - Update last-run timestamps, set cooldowns, or schedule follow-ups.

`Design scenes so each step is predictable and side effects are explicit`
