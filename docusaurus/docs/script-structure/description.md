---
sidebar_position: 2
id: description
title: Description of Scene triggering
sidebar_label: Scene triggering
---

A **Scene** is an event-driven automation that executes when a trigger event occurs, typically a device state change (motion detected, door opened/closed, relay toggled, temperature crossing a threshold, or a time condition is met). This page explains how **Scene Triggering** works, how to avoid unwanted repetitions, common error types, and practical strategies to make scene scripts stable.

---

## How scenes are triggered

Scenes run in response to events registered during initialization or by the trigger configuration.

**Typical trigger types:**

- **State change** - Sensor or input changes value.
  - `motion = false -> true`
- **Threshold crossing** - Numeric value crosses a configured limit
  - `temperature > 30`
- **Schedule** - Time-based triggers or recurring timers.

:::info
When an event occurs, the script evaluates the scene’s condition logic and decides whether to execute the action block.
:::

---

## What is an event

An **event** is a change that happens and can be detected. Scenes react only when such an event occurs.

Events are generated when something changes, such as:

- **A sensor reports a new value**
  - motion goes from false to true;
  - door goes from closed to open;
- **A numeric value crosses a threshold**
  - temperature rises above 30°C;
- **A scheduled time is reached**
  - every day at 08:00;
- **A device action happens**
  - relay toggles ON or OFF;

Events are the starting point for every scene. If no new event occurs, the scene will not run.

---

## Preventing repeated executions

**Scenes** do not continuously loop just because a condition remains true. They are event-driven: if the condition stays unchanged, the scene will not re-trigger until a new event occurs.

- **Single-event behavior** - A trigger fires when the observed state changes.

:::note
Continuous true state does not cause repeated triggers.
:::

- **Repeated triggers** - Use explicit repeated triggers or timers when continuous execution is required.
- **Cooldowns** - Implement time-based guards to avoid rapid re-triggering.

Here is a simple example: a motion sensor triggers a scene when motion becomes detected. While motion remains detected, the scene will not re-run until motion changes state again `(true -> false -> true)`.

---

## Runtime flow and trigger lifecycle

- **Initialization** - Scene registers triggers and prepares state.
- **Event occurs** - A registered trigger fires (state change, threshold, schedule).
- **Condition evaluation** - Scene checks its conditions; if true, it proceeds.
- **Action execution** - Scene performs commands, updates state.
- **Post-action** - Update last-run timestamps, set cooldowns, or schedule follow-ups.
