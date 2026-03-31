---
sidebar_position: 4
id: handlers
title: What is a Handler?
sidebar_label: Trigger Handlers
---

A handler is a named JavaScript function that runs when a trigger activates. Handlers help with organizing the automation logic into separate blocks instead of placing everything directly inside `when()` or `doBlock()`.

:::note
Handlers are optional, but they are very useful in larger or more complex scripts.
:::

---

## Why Handlers are used

**They are used for the following reasons:**

- Combine several different automations inside one script.
- Keep logic separated and easier to understand.
- Reuse the same function for multiple triggers.
- Avoid long `when()` / `doBlock()` functions.
- Build more advanced logic without repeating code.

Handlers are especially useful when a script contains multiple triggers, multiple devices, or more complex conditions.

- For simple automations, handlers can be skipped.
- For more advanced scripts, handlers make the structure cleaner and easier to maintain.

---

## Examples

**1. Trigger on any change**

```js title="handler-on-any-change.script.js" file=../scripts/handler-on-any-change.script.js

```

---

**2. Trigger once**

```js title="handler-trigger-once.script.js" file=../scripts/handler-trigger-once.script.js

```

**3. Trigger with hold‑off**

<!-- prettier-ignore-start -->

```js title="handler-hold-off.script.js" file=../scripts/handler-hold-off.script.js

```

<!-- prettier-ignore-end -->

---

**4. Repeated trigger**

```js title="handler-repeated.script.js" file=../scripts/handler-repeated.script.js

```

---

## How Handlers work

- They must be named functions.
- They do not accept arguments.
- They can access devices, variables, and state directly.
- They can be used together with `when()` and `doBlock()` or replace them in simple scripts.

A handler is a function that the trigger calls when it fires.

---

## When to use when() and doBlock()

`when()` and `doBlock()` are the basic building blocks of a trigger:

- **when()** - Evaluates a condition and returns true or false.
- **doBlock()** - Runs the actions if `when()` returns true.

In more complex scripts, there are:

- Multiple triggers;
- Shared logic reused by several triggers;
- Cleaner separation between conditions and actions;

In these cases, all of the three can be combined:

- **when()** - Checks the condition.
- **doBlock()** - Defines the action block.
- **handler** - Contains the actual logic you want to run.

---

## Best practices

- Use descriptive handler names (e.g., handleDoorClosed, handleHighTemp).
- Keep handler logic short.
- Avoid complex conditions inside handlers.
- Use handlers consistently across all scripts.

---

## More examples

- **[Combined home automation](https://docs.sp.infn.dev/examples/handlers/combined-home-automation)**
