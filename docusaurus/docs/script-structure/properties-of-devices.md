---
sidebar_position: 6
---

## Properties of devices

### Sensor

- .temperature – current temperature reading (read-only).
- .humidity – current humidity % (read-only).
- .lux/.illuminance – light level (read-only, if supported).
- .motion/.contact – motion detected / door open (read-only, model-dependent).

### Light

- .on – light ON/OFF (read + write).
- .brightness/.level – dim level 0–100 (read + write, dimmers only).
- .color/.rgb/.temperature – color / white temp (read + write, bulbs only).

### Relay

- .on – relay output state (read + write).
- .power – watts (read-only, if power metering).
- .energy/.kwh – accumulated energy (read-only, metering).

### eMeter

- .power – instantaneous power (W) (read-only).
- .voltage – measured voltage (V) (read-only).
- .current – measured current (A) (read-only).
- .energy/.kwh – total energy (read-only).
