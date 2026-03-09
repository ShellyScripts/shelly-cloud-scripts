---
sidebar_position: 4
---

# Device's phases

Energy‑monitoring devices support three‑phase electrical systems. The device exposes three separate measurement channels, typically labeled:

- **a** -> Phase A.
- **b** -> Phase B.
- **c** -> Phase C.

Each phase is monitored independently, allowing the device to report voltage and power values per phase.

### Per‑Phase measurement properties

There are two measurement types for each phase:

**1. Power Measurements**

- aPower.
- bPower.
- cPower.

These represent the instantaneous active power (in watts) measured on each phase.

**Use cases:**

- Monitoring load distribution.
- Detecting overload on a specific phase.
- Tracking consumption patterns in multi‑phase installations.

**2. Voltage Measurements**

- aVoltage.
- bVoltage.
- cVoltage.

These represent the line voltage (in volts) measured on each phase.

**Use cases:**

- Detecting phase imbalance.
- Identifying voltage drops or phase loss.
- Ensuring stable supply across all phases.
