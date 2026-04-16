---
sidebar_position: 5
id: group
title: What are Device Groups?
sidebar_label: Device Groups
---

Device Groups let you control multiple devices as one unit (all lights in “Living room lights”). In scripts, you create a group variable by referencing its _Group ID_:

```js
var lights = Shelly.getGroup(1);
```

<!-- ![Script page add group](images/script-page-add-group.png) -->

Adds a group (multiple devices combined together) variable.

- The group ID is an integer (1,2,3,...), unlike device IDs which are strings.
- A group contains devices of the same type (switches/relays), so one command (ON/OFF) applies consistently to all members.
- Use groups to avoid repeating the same action across many devices and keep scripts simpler.

## Example

This script turns on a group of lights when motion is detected, but only if the room is dark. When the motion sensor detects motion, a parameter is used as a darkness threshold and if the condition is true, lights turn on.

<!-- prettier-ignore-start -->

```js title="motion-activated-lights-dark.js" file=../scripts/motion-activated-lights-dark.js

```

<!-- prettier-ignore-end -->

## More examples

- **[Device Group light on motion](https://docs.sp.infn.dev/examples/groups/motion-activated-lights-dark)**

## Creation through the UI

See this **[page](https://docs.sp.infn.dev/ui/snippets/#device-groups)**.

<!--
<img src="/img/script-editor/script-page-add-group.png" alt="Script page add group" width="600" /> -->
