---
sidebar_position: 3
---

### How Scene Scripts differ from Scenes

#### 1. Execution environment

- Scene Scripts run in the cloud, not on a device
- They do not consume device resources
- They continue to operate even if individual devices reboot or temporarily disconnect

#### 2. Access to all devices

- They can react to events coming from any device in the user’s profile
- They can read information from all devices (sensors, states, power readings, etc.)
- They can send commands to any device, not only one

#### 3. Group control

- Scene Scripts can send group commands
- Useful for synchronized actions (e.g., turn off all lights in a group)

#### 4. Global context awareness

Scene Scripts have access to cloud‑based contextual information, including:

**Sunrise and sunset times** - Automatically adjusted for the user’s location

**Weather information** - Temperature, humidity, conditions

**User's profile data** - Device states, room assignments, groups, and more

#### 5. Global variables

- Scene Scripts can share information between scripts
- Global variables allow scripts to communicate, synchronize, or maintain shared state
- Enables multi‑script automation ecosystems

#### 6. Cross‑device event handling

Scene Scripts can react to:

- Events from any device
- Combined events from multiple devices
- Complex multi‑device conditions. This makes them ideal for whole‑home logic.
