---
sidebar_position: 1
id: overview
title: Troubleshooting -> common troubles
sidebar_label: Troubleshooting
---

# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

("The script you provided is invalid.") - Script can’t be parsed/compiled (syntax/structure error). It won’t start.

```javascript
if (temp > 25   // closing bracket is missing
{
  ac.on = true;
}
```

("A required device with id `'${deviceId}'` is missing.") - A referenced deviceId isn’t found/paired/accessible; automation can’t bind to it.

```javascript
deviceFactory.getDevice("BAD_ID_123");
```

("Device command `'${deviceName}.${field}'` is invalid.") - You tried to write a non-existent/unsupported field (e.g., deviceName.field).

```javascript
ac.power = 1; // trying to command a field that doesn’t exist
```

("Device check `'${deviceName}.${field}'` is invalid.") - You tried to read/check a non-existent/unsupported field in when().

```javascript
return tempSensor.tempC > 25; // field name wrong; should be temperature
```

("Field `'${deviceName}.${field}'` is read-only and cannot be used in a command.") - Field is status-only; can’t be assigned (command).

```javascript
ac.temperature = 23; // status field, not commandable
```

("Field `'${deviceName}.${field}'` is write-only and cannot be used in a check.") - Field can be set but not read back; can’t be used in conditions.

_Checking a command field in when() instead of using a trigger/event._

("Type mismatch for assignment `'${deviceName}.${field}'`: expected `${expectedType}` but got `${actualType}`.") - Wrong data type assigned (e.g., string instead of boolean/number).

```javascript
ac.on = "true"; // string - expected boolean
```

("Utility command `'${method}'` does not exist.") - Utility method name doesn’t exist (typo/unsupported).

```javascript
sceneUtils.setActiveTimes(...)  // typo; method name wrong; should be setActiveTime
```

("DeviceTrigger declaration `'${deviceName}.${method}'` does not exist.") - Trigger method in init() is invalid/unknown.

```javascript
tempSensor.setTriggerOnce("temperature > 25"); // method not supported on that object
```

("Invalid check `'${field}'` in trigger declaration `'${deviceName}.${method}'`.") - Trigger references an invalid field for that trigger type.

```javascript
tempSensor.setRepeatedTrigger("on == true"); // temp sensor has no “on”
```

("Scene device commands exceed the max limit: `${commands}/${limit}`") - You exceeded the max allowed device commands in one scene/script.

_One scene sets On/Off/brightness for too many devices (e.g., 60+) in one run._

("Error during js run: ") - Runtime error while executing (undefined, null, exception). Script stops/fails.

```javascript
return tempSensor.temperature.toFixed(1) > 25; // when temperature is null -> exception
```

("Failed to convert scene") - Scene -> script conversion couldn’t map something unsupported.

_Scene uses UI-only features (some notifications/solar logic) that can’t map to script._

("DeviceTrigger set in init is different from when block") - Trigger configured in init() doesn’t match logic expected in when().

init() triggers

```javascript
temperature > 25;
```

but when() checks

```javascript
humidity > 70;
```

("Sunrise and sunset conditions are available only with a premium subscription. Please upgrade your account to use them."); - Sunrise/sunset (solar) conditions require Premium.

_Adding a Solar condition on a non-Premium account._
