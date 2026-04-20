---
sidebar_position: 7
id: troubleshooting
title: Troubleshooting
sidebar_label: Troubleshooting
---

# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

**1. ("The script you provided is invalid.")** - Script can’t be parsed/compiled (syntax/structure error). It won’t start.

```javascript
if (temp > 25   // closing bracket is missing
{
  ac.on = true;
}
```

**2. ("A required device with id `'${deviceId}'` is missing.")** - A referenced deviceId isn’t found/paired/accessible; automation can’t bind to it.

```javascript
Shelly.getDevice("BAD_ID_123");
```

**3. ("Device command `'${deviceName}.${field}'` is invalid.")** - You tried to write a non-existent/unsupported field (e.g., deviceName.field).

```javascript
ac.power = 1; // trying to command a field that doesn’t exist
```

**4. ("Device check `'${deviceName}.${field}'` is invalid.")** - You tried to read/check a non-existent/unsupported field.

```javascript
return tempSensor.tempC > 25; // field name wrong; should be temperature
```

**5. ("Field `'${deviceName}.${field}'` is read-only and cannot be used in a command.")** - Field is status-only; can’t be assigned (command).

```javascript
ac.temperature = 23; // status field, not commandable
```

**6. ("Field `'${deviceName}.${field}'` is write-only and cannot be used in a check.")** - Field can be set but not read back; can’t be used in conditions.

**7. ("Type mismatch for assignment `'${deviceName}.${field}'`: expected `${expectedType}` but got `${actualType}`.")** - Wrong data type assigned (e.g., string instead of boolean/number).

```javascript
ac.on = "true"; // string - expected boolean
```

**8. ("Utility command `'${method}'` does not exist.")** - Utility method name doesn’t exist (typo/unsupported).

```javascript
Shelly.setActiveTimes(...)  // typo; method name wrong; should be setActiveTime
```

**9. ("DeviceTrigger declaration `'${deviceName}.${method}'` does not exist.")** - Trigger method is invalid/unknown.

```javascript
Shelly.setTriggerOnce(tempSensor, "temperature > 25"); // method not supported on that object
```

**10. ("Invalid check `'${field}'` in trigger declaration `'${deviceName}.${method}'`.")** - Trigger references an invalid field for that trigger type.

```javascript
Shelly.setRepeatedTrigger(tempSensor, "on == true"); // temp sensor has no “on”
```

**11. ("Scene device commands exceed the max limit: `${commands}/${limit}`")** - You exceeded the max allowed device commands in one scene/script.

:::note
One scene sets On/Off/brightness for too many devices (e.g., 60+) in one run.
:::

**12. ("Error during js run: ")** - Runtime error while executing (undefined, null, exception). Script stops/fails.

```javascript
return tempSensor.temperature.toFixed(1) > 25; // when temperature is null -> exception
```

**13. ("Failed to convert scene")** - Scene -> script conversion couldn’t map something unsupported.

:::note
Scene uses UI-only features (some notifications/solar logic) that can’t map to script.
:::

**14. ("Initialized DeviceTrigger is different from condition check")** - Trigger doesn’t match logic expected in a condition check.

Initialize a trigger

```javascript
setTriggerOnce(device, "temperature > 30");
```

The condition check is different

```javascript
var condition = device.humidity > 70;

if (condition) {
  Shelly.sendPhoneStandardNotification("alert");
}
```

**15. ("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them.")** - Sunrise/sunset (solar) conditions require Premium.

:::note
You cannot add a Solar condition on a non-premium account.
:::

**16. Scripts are stateless** - This means that each trigger runs the script from the beginning. Because of this, variables are reset on every execution. The only way to preserve state between executions is the global object. For persistent state, you must use `global.counter` instead of a local variable.

```js
var kitchen = Shelly.getDevice("x"); // Kitchen

var counter = 0;

Shelly.setRepeatedTrigger(kitchen, "aPower", () => {
  if (counter === 0) {
    counter = counter + 1;
  } else {
    Shelly.logActivity();
  }
});
```

Here, `counter` is always reset to 0 when the script starts, so the condition `counter === 0` is always true. To keep the value between executions, you must use a global variable.

```js
var kitchen = Shelly.getDevice("x"); // Kitchen

function checkPower() {
  if (typeof global.counter === "undefined") {
    global.counter = 0;
  }

  if (global.counter === 0) {
    global.counter = global.counter + 1;
  } else {
    Shelly.logActivity();
  }
}

Shelly.setRepeatedTrigger(kitchen, "aPower", checkPower);
```
