---
sidebar_position: 4
id: handlers
title: What is a Handler?
sidebar_label: Trigger Handlers
---

Handlers are named JavaScript functions that define what should happen when a trigger activates. They allow writing reusable logic that reacts to device events without placing all code inside `when()` or `doBlock()` structures. Handlers are an optional parameter in the trigger.

:::note
Handlers make scripts easier to read, maintain, and reuse.
:::

---

## How Handlers work

**Handlers follow a few simple rules:**

- They must be named functions.
- They do not accept arguments.
- Handlers access devices and variables directly from the script’s scope.
- They fully replace `when()` and `doBlock()`.

---

## Why use Handlers?

**Handlers help with:**

- Keep trigger logic clean and readable.
- Reuse the same handler for multiple triggers.
- Separate device logic from trigger configuration.
- Maintain consistent structure across scripts.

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

## Best practices

- Use descriptive handler names (e.g., handleDoorClosed, handleHighTemp).
- Keep handler logic short.
- Avoid complex conditions inside handlers.
- Use handlers consistently across all scripts.

---

## More examples

- **[Combined home automation](https://docs.sp.infn.dev/examples/handlers/combined-home-automation)**
