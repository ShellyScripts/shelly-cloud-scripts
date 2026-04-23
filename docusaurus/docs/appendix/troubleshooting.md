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

## 1. Unsupported syntax

### 1.1 - setTimeout

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setTriggerOnce(light, "on == false", () => {                                                              
    setTimeout(() => { light.on = true; }, 1000);                                                                             
});
```

### 1.2 - setInterval   

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setTriggerOnce(light, "on == false", () => {
    setInterval(() => { light.on = true; }, 500);                                                                             
});      
```

### 1.3 - clearTimeout     

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setTriggerOnce(light, "on == false", () => {
    clearTimeout(1);                                                                                                          
    light.on = true;                                      
});    
```

### 1.4 - clearInterval  

```js
var light = Shelly.getDevice("x");         
Shelly.setTriggerOnce(light, "on == false", () => {                                                              
    clearInterval(1);
    light.on = true;                                                                                                          
});   
```

### 1.5 - eval

```js
var light = Shelly.getDevice("x");         
Shelly.setTriggerOnce(light, "on == false", () => {                                                              
    eval("light.on = true");
}); 
```

### 1.6 - new Promise

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setTriggerOnce(light, "on == false", () => {
    var p = new Promise((res) => res(1));                                                                                   
    light.on = true;                                                                                                          
});
```

### 1.7 - async function declaration  

```js
var light = Shelly.getDevice("x");   

async function handler() { 
  light.on = true; 
}       

Shelly.setTriggerOnce(light, "on == false", handler); 
```

### 1.8 - async function expression      

```js
var light = Shelly.getDevice("x");         
Shelly.setTriggerOnce(light, "on == false", async function () {                                                               
    light.on = true;
});   
```

### 1.9 - async arrow  
```js                                                                                                           
var light = Shelly.getDevice("x");   

var handler = async () => { 
  light.on = true; 
};

Shelly.setTriggerOnce(light, "on == false", handler);
```

### 1.10 - await  
```js                                       
var light = Shelly.getDevice("x");                                                                             
  
function handler() { 
  await Promise.resolve(); 
  light.on = true; 
}

Shelly.setTriggerOnce(light, "on == false", handler);   
```

### 1.11 - init/when/do structure
```js
var light = Shelly.getDevice("x");                                                                             
  function when()    { return light.on == false; }
  function doBlock() { light.on = true; }  
``` 

## 2. JS run failed (rejected at save time)
### 2.1 - SyntaxError        

```js                   
var light = Shelly.getDevice("x");                                                                             
  function broken(         // missing closing parenthesis & braces                                                                    
  Shelly.setTriggerOnce(light, "on == false", broken);  
```

## 3. JS run failed (runtime errors)
### 3.1 - Infinite loop outside a handler   

```js
var light = Shelly.getDevice("x");

if(global.counter === undefined) {
  global.counter = 0;
}
while (true) { 
  global.counter++; 
}                                                                                                   

Shelly.setTriggerOnce(light, "on == false", () => light.on = true);
```

### 3.2 - Infinite loop inside a trigger handler   

```js
var btn = Shelly.getDevice("x");  

if(global.counter === undefined) {
  global.counter = 0;
}

Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
  while (true) { global.counter++;}                                                                                               
});   
```

### 3.3 - Stack overflow example 1  

```js
var btn = Shelly.getDevice("x");   

function recurse() { 
  recurse(); 
}

Shelly.setTriggerOnce(btn, "battery == 30", recurse); 
```

### 3.4 - Stack overflow example 2  

```js
var btn = Shelly.getDevice("x");           
  
function a() { 
  b(); 
}                                                                                                         
function b() { 
  a(); 
}

Shelly.setTriggerOnce(btn, "battery == 30", a);
```

### 3.5 - ReferenceError

```js
var light = Shelly.getDevice("x");                                                                             
var btn = Shelly.getDevice("REAL_DEVICE_ID");
Shelly.setTriggerOnce(btn, "battery == 30", () => light.on = undefinedVariable); 
```

### 3.6 - TypeError (null property set)  

```js
var btn = Shelly.getDevice("x");           
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
    var x = null;
    x.foo = 1;                                                                                                                
});  
```

### 3.7 - TypeError (not a function)   

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
    var y = undefined;                                                                                                      
    y();                                                  
});  
```

### 3.8 - RangeError (non-stack); EXPECTED: JS_RUN_FAILED "Invalid array length"      

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
    var arr = new Array(-1);                                                                                                
});
```

### 3.9 - RangeError (toFixed bounds); JS_RUN_FAILED "toFixed() digits argument must be ..."           

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
    (1).toFixed(101);                                                                                                         
}); 
```

### 3.10 - Error thrown; JS_RUN_FAILED 

```js
var btn = Shelly.getDevice("x");           
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
    throw new Error("boom");
}); 
```

### 3.11 - JSON.parse; JS_RUN_FAILED   "Unexpected token ... is not valid JSON"

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
    JSON.parse("not json");                                                                                                   
});
```

## 4.Scene-validation errors (rejected at save time)  

### 4.1 - SCRIPT_HAS_NO_TRIGGERS

```js
var light = Shelly.getDevice("x");                                                                             
light.on = true;   // action with no trigger anywhere
```

### 4.2 - SCRIPT_HAS_NO_ACTIONS  

```js
var btn = Shelly.getDevice("x");           
Shelly.setTriggerOnce(btn, "battery == 30", () => { });
``` 

### 4.3 - MISSING_DEVICE

```js
var btn = Shelly.getDevice("x");       
var phantom = Shelly.getDevice("ffffffffffff"); // not in user acc                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => phantom.on = true);
```

### 4.4 - INVALID_DEVICE_COMMAND 

```js
var light = Shelly.getDevice("x");                                                                             
var btn = Shelly.getDevice("y");
Shelly.setTriggerOnce(btn, "battery == 30", () => light.nonExistent = 42); 
```

### 4.5 - INVALID_DEVICE_CHECK (condition on a property the device doesn't have)  

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setCondition(light, "nonExistent == true");                                                                            
Shelly.setTriggerOnce(light, "on == false", () => light.on = true); 
```

### 4.6 - WRITE_ONLY_FIELD_CHECK (delay/timeout used as a check)

```js
var light = Shelly.getDevice("x");         
Shelly.setCondition(light, "delay == 5");                                                                                     
Shelly.setTriggerOnce(light, "on == false", () => light.on = true);
```

### 4.7 - INVALID_TRIGGER_CHECK 

```js
var light = Shelly.getDevice("x");                                                                             
Shelly.setTriggerOnce(light, "nonExistent == 1", () => light.on = true);
```

### 4.8 - INVALID_UTILITY_COMMAND 

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
    Shelly.doSomethingCustom("hi");                                                                                           
});
```

### 4.9 - UNINITIALIZED_GLOBAL 

```js
var light = Shelly.getDevice("x");                                                                             
var btn = Shelly.getDevice("y");
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
  if (global.neverSetAnywhere > 3) { 
    light.on = true; 
  } 
});
```

### 4.10 - SOLAR_TRIGGER_PREMIUM_FEATURE (save as a non-premium user)

```js
var light = Shelly.getDevice("x");         
Shelly.setSolarTrigger({ event: "sunrise", direction: "before", time: "06:35" }, () => light.on = true);
```

### 4.11 - notification: missing params

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
  Shelly.sendEmailNotification();                                                                                           
});
```

### 4.12 - notification: message required 

```js
var btn = Shelly.getDevice("x");                                                                               
Shelly.setTriggerOnce(btn, "battery == 30", () => {
  Shelly.sendEmailNotification("30s");   // duration, no message                                                  
});                                                                                                                           
```

### 4.13 - notification: object-literal no longer supported 

```js
var btn = Shelly.getDevice("x");           
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
    Shelly.sendEmailNotification({ message: "hi", delay: 5 });
});
```

### 4.14 - notification: invalid parameter type    

```js
var btn = Shelly.getDevice("x");           
Shelly.setTriggerOnce(btn, "battery == 30", () => {                                                                   
    Shelly.sendEmailNotification(42);
});
```   