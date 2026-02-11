---
sidebar_position: 1
---

# Groups

Groups are a way to combine multiple devices of the same type into a single control, so you can manage them together as one unit.

What they’re used for

- **One-tap control** - turn several lights/plugs/relays on or off at once
- **Organization** - “All kitchen lights”, “Upstairs heating”, “Outdoor sockets”
- **Automations** - use the group in Scenes so the same action applies to all members

> ⭐ In scripts, a group can be referenced by its integer Group ID

```javascript
deviceFactory.getGroup(1);
```

<img src="/img/groups/groups-page.png" alt="Groups page" width="600" />

<!-- ![Groups page](images/groups-page.png) -->

The Groups page provides a centralized interface for viewing, organizing, and controlling all device groups. A group represents a collection of related device components—typically relays, lights, or other controllable outputs—bundled together for easier management.

The All Groups tab displays every group created across all rooms, regardless of device type or location.
A room selector (e.g., All rooms) allows filtering the list to show only groups belonging to a specific room.

## Group Cards

Each group is represented as a card containing:

- Group name
- Control buttons for the devices inside the group
- Power controls (ON/OFF)

## Actions

Two action buttons appear in the top‑right corner:

- **Add Group (+)**
  Opens the dialog for creating a new group, allowing you to name it and assign components.
- **Edit (pencil icon)**
  Enables editing existing groups, including renaming, reordering, or modifying their contents.
