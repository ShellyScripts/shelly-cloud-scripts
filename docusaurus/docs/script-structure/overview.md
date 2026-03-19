---
sidebar_position: 1
id: overview
title: How Scripts are structured?
sidebar_label: Script structure
---

---

Script structure is designed to be more direct, readable, and intuitive. Instead of separating logic into predefined functions like `init()`, `when()`, and `doBlock()`, scripts now execute from top to bottom just like standard **JavaScript**.

You begin by declaring devices, thresholds, time windows, and any custom state you need. Triggers are registered at the top as well, keeping all configuration in one place.

Once the setup is defined, the logic is checked in **if** and **else blocks**. Conditions are expressed inline, and actions follow immediately, making the script easier to understand. This structure helps you focus on the actual automation logic rather than on specific functions.

:::note
If you want to see how the function‑based structure looks like, you can visit this **[page](https://docs.sp.infn.dev/appendix/script-structure)**.
:::

---

## Configuration

Scripts begin with the following elements, which define the behavior, logic, and execution conditions:

- **Devices** - The hardware or virtual components the script interacts with or monitors.
- **Threshold values** - Numeric limits that determine when certain actions or alerts should be triggered.
- **Time windows** - Specific periods during which rules, checks, or automated actions are active.
- **Custom state variables** - User‑defined variables used to store states or track conditions.
- **Global variables** - Shared values accessible from all scripts for consistent configuration.
- **Triggers** - Events that initiate script execution.

---

## Example

```js
var dwSensor = deviceFactory.getDevice("x"); // Door Sensor
var motionSensor = deviceFactory.getDevice("y"); // Motion Sensor
var button = deviceFactory.getDevice("z"); // Button

button.setTriggerOnce("o1PressedTwice");

var condition = (dwSensor.open && motionSensor.motion) || button.o1PressedTwice;

if (condition) {
  sceneUtils.sendPhoneStandardNotification("alert");
}
```

The script begins by initializing three device variables:

- Door sensor.
- Motion sensor.
- Button.

After that, a trigger is configured so the button can detect a double press event. The main condition is then defined and stored in a separate variable.

Finally, the script checks the value of this condition, and if it evaluates to true, a standard phone notification is sent.

---

### Initialization

The initialization phase sets up the script’s basic environment, ensuring everything is ready before the main logic starts running.

**Typical responsibilities:**

- Load and validate parameters (IDs, thresholds, schedules).
- Set initial state (flags, counters, timestamps).
- Register triggers for sensors, buttons, timers, or schedules.
- Start timers or intervals for periodic checks.
- Perform initial reads to ensure the script starts in a known state.

---

### Condition evaluation

Conditions determine whether the automation should run at a given moment. It is evaluated whenever a trigger fires.

**Common checks include:**

- Sensor values and thresholds.
- Time-of-day or day-of-week windows.
- Cooldown logic.
- Device states or flags.

---

### Action execution

Action execution handles the operations the script performs once all conditions are met.

**Typical actions include:**

- Changing device states (turn on/off, adjust levels, switch modes).
- Updating variables or flags to track progress or prevent repeated triggers.
- Sending notifications or logging events.

---

See the different types of syntax for the script structure **[here](https://docs.sp.infn.dev/appendix/script-structure-syntax)**.

---
