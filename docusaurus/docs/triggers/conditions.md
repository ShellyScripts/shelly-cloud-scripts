---
sidebar_position: 3
id: trigger
title: What is a Condition?
sidebar_label: Conditions
---

Conditions determine whether a scene should run. Conditions can check things like time, device states, or sensor readings, and they can be combined using logical operators such as AND or OR. For more details on how conditions work, see the documentation **[here](https://docs.sp.infn.dev/category/conditions)**.

- `Trigger` is the event that starts the evaluation (WHEN something happens).
- `Condition` is the extra requirements that must be true before actions run (ONLY IF…).

:::important
When a condition is checked, the last value received from the device is used. This value might be recent, but it can also be old if the device hasn’t sent data recently.
:::

**Trigger use cases:**

- Motion detected.
- Door opened.
- Relay turned on.
- Temperature crosses a threshold.
- Schedule time occurs.

**Condition use cases:**

- Only at night.
- Only if illuminance < 50.
- Only if home mode is ON.
- Only if power > 1000 W.

:::info
You can add an unlimited number of conditions to a Scene. However, conditions alone cannot start an automation - a trigger is always required to initiate the evaluation. For more details about triggers, see this **[page](https://docs.sp.infn.dev/triggers/overview/)**.
:::

---

## How Triggers and Conditions drive automated actions

<img src="/img/triggers-and-conditions/trigger-and-condition.png" alt="How triggers and conditions work" width="600" />

---

## Example

```js
const params = {
  limitW: 2000,
};

var powerMeter = deviceFactory.getDevice("x"); // Power meter

function when() {
  powerMeter.power > params.limitW;
}
```

It is defined a parameter object containing `limitW = 2000`, which represents a power threshold in watts. It then retrieves the power‑meter device using `deviceFactory.getDevice("x")` and assigns it to powerMeter. As `when()` runs, it checks if `powerMeter.power > params.limitW`. The condition becomes true when the meter reports power above 2000 W.

---
