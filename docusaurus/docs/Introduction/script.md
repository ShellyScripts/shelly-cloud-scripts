---
sidebar_position: 3
id: script
title: What is a Scene Script?
sidebar_label: Scripts
---

A Script (Shelly Script) is a custom automation program that executes logic defined by the user. Scripts enable advanced, stateful, and highly flexible automations that go far beyond what can be achieved through the standard UI or Scenes. They allow you to implement complex logic, maintain internal state, and react to events in ways that Scenes alone cannot support.

Scene Scripts are a separate type of automation script that run in the cloud, not on a specific device. They provide a global automation layer across the entire user profile.
Scene Scripts are designed for scenarios where automation must involve multiple devices, global data, or cloud‑based information.

## What Scene Scripts are used for

- Automations that depend on multiple devices.
- Logic that requires global awareness (sunset, weather, location).
- Coordinated actions across rooms or groups.
- Scenarios where device scripts are too limited or too isolated.
- Sharing data between automations.
- Cloud‑level logic that must run even when devices are offline or rebooting.
- Automations that require mathematical expressions based on selected values or sensor readings.

Scene Scripts can evaluate complex mathematical formulas using values chosen by the user or retrieved from any device. This allows implementing advanced conditions such as calculated thresholds, dynamic limits, proportional logic, or multi‑sensor computations that are not possible with standard Scenes.

## Scene Scripts key features

### 1. Execution environment

- Scene Scripts run in the cloud.
- They do not consume device resources.
- They continue to operate only with the devices that are currently online.

### 2. Access to all devices

- They can react to events coming from any device in the user’s profile.
- They can read information from all devices (sensors, states, power readings, etc.).
- They can send commands to any device, not only one.

### 3. Group control

- Scene Scripts can send group commands.
- Useful for synchronized actions (e.g., turn off all lights in a group).

### 4. Global context awareness

Scene Scripts have access to cloud‑based contextual information, including:

**Sunrise and sunset times** - Automatically adjusted for the user’s location.

**Weather information** - Temperature, humidity, conditions.

**User's profile data** - Device states, room assignments, groups, and more.

### 5. Global variables

- Scene Scripts can share information between scripts.
- Global variables allow scripts to communicate, synchronize, or maintain shared state.
- Enables multi‑script automation ecosystems.

### 6. Cross‑device event handling

Scene Scripts can react to:

- Events from any device.
- Combined events from multiple devices.
- Complex multi‑device conditions. This makes them ideal for whole‑home logic.
