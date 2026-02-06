---
sidebar_position: 3
---

## Detailed description of scene triggering

Scenes are _event-driven_ - they execute when a trigger event happens, typically a state change (e.g., motion -> detected, door -> open/closed, relay -> on/off, temperature crosses a threshold).

### How to prevent repetitions?

- The script does not loop and run the Scene constantly just because the condition remains true.
- If your conditions are true but nothing changes (no new event), the Scene will not trigger again.

#### Example

You have a trigger for a motion detection. The trigger detects a motion and the Scene is executed. While the motion stays detected it will not re-trigger repeatedly unless motion changes again

> 💡 If you want a Scene to run continuously, use a repeated trigger style automation.
