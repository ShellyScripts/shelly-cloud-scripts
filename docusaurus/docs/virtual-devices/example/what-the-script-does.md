### What this script does

This script automates the control of an air conditioner (AC) based on two factors:

- The current room temperature, measured by a temperature sensor
- The Home/Away virtual variable, which acts as a mode switch

The AC will operate only when Home/Away is ON. If Home/Away is OFF, the AC is forced OFF regardless of temperature.

When Home/Away is ON, the script keeps the room temperature within a defined range:

- If the temperature drops below minTemp, the AC turns ON
- If the temperature rises above maxTemp, the AC turns OFF

This creates a simple thermostat behavior that is active only when the user is at home.

**init()**

- Sets 24/7 active time
- Triggers on _homeaway.on_ changes
- Re-triggers when temperature crosses min/max

**when()**

Allows execution either when Away (to turn AC off) or when Home and temp is outside the band

**doBlock()**

Applies the correct command (Away -> off, Home -> temp-based on/off)
