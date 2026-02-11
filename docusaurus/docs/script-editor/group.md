---
sidebar_position: 5
---

# Group

<img src="/img/script-editor/script-page-add-group.png" alt="Script page add group" width="600" />

<!-- ![Script page add group](images/script-page-add-group.png) -->

Adds a group (multiple devices combined together) variable.
Groups let you control multiple devices as one unit (all relays in “Living room lights”). In scripts, you create a group variable by referencing its _Group ID_:

```js
var relays = deviceFactory.getGroup(1);
```

- The group ID is an integer (1,2,3,...), unlike device IDs which are usually strings.
- A group contains devices of the same type (switches/relays), so one command (ON/OFF) applies consistently to all members.
- Use groups to avoid repeating the same action across many devices and keep scripts simpler.
