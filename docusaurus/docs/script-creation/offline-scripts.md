---
sidebar_position: 3
id: offline-scripts
title: Offline Scripts
sidebar_label: Offline Scripts
---

Offline scripts run directly on a Shelly relay device. They do not need an internet connection and in most cases do not even require a Wi-Fi network. The script is stored on the device and executes there — independent of the cloud.

:::note
Offline script templates are marked with a crossed-out cloud icon in the template list.
:::

:::note
Not all Shelly devices support offline scripting. Only relay devices with local script execution support can store and run scripts independently.
:::

## Execution environment

The script is uploaded to a relay device. That device is where the script lives — it stores the script and runs it locally without relying on any external service.

## Communicating with other devices

An offline script can interact with other devices in two ways:

- **Bluetooth** — no Wi-Fi required. The relay communicates directly with nearby Bluetooth-enabled Shelly devices.
- **HTTP** — requires the home Wi-Fi network, but no internet access. The relay sends requests to other devices on the local network.

## Accessing the device console

The script's console log runs on the device itself. To access it, open a browser and navigate to the device's local IP address.

:::tip
You can find the device's local IP address in the Shelly app under the device settings.
:::

## Example

The same scenario — opening a gate with a BLE button — written two ways.

### Embedded JavaScript (offline)

Runs directly on the Shelly roller device. No internet, no cloud. The script listens for BLE scan results, tracks the cover state via a status handler, and opens the gate on a single button press — but only if the gate is not already opening.

```js
let switchId = 0;
let buttonMacAddr = "x";

let lastDirection = null;
let coverState = null;

function getEvent(payload) {
    if (!payload || !payload.length) {
        return null;
    }
    var events = [null, "single", "double", "triple", "long"];
    return events[payload.charCodeAt(payload.length - 1) & 0xff] || null;
}

function openCover() {
    Shelly.call("Cover.Open", { id: switchId });
}

function onCoverStatus(e) {
    if (e.component !== "cover:0") {
        return;
    }
    if (e.delta.state !== undefined) {
        coverState = e.delta.state;
    }
    if (e.delta.last_direction !== undefined) {
        lastDirection = e.delta.last_direction;
    }
}

function bleScanCallback(event, result) {
    if (event !== BLE.Scanner.SCAN_RESULT) {
        return;
    }
    if (!result.addr || result.addr !== buttonMacAddr) {
        return;
    }
    if (!result.service_data || !result.service_data.fcd2) {
        return;
    }
    var press = getEvent(result.service_data.fcd2);
    if (press !== "single") {
        return;
    }
    if (coverState === "opening") {
        return;
    }
    if (lastDirection === "close") {
        openCover();
    }
}

BLE.Scanner.Start({ duration_ms: BLE.Scanner.INFINITE_SCAN, active: true });
Shelly.addStatusHandler(onCoverStatus);
BLE.Scanner.Subscribe(bleScanCallback);
```

### Cloud script (Shelly Scenes)

The same logic written in the Shelly Scenes scripting environment. More concise — the platform handles BLE scanning, device state tracking and trigger management.

```js
var gate = Shelly.getDevice("x");
var gateButton = Shelly.getDevice("y");

function openGate() {
    if (gate.closed) {
        gate.open = true;
    }
}

Shelly.setTriggerOnce(gateButton, "o1PressedOnce", openGate);
```

