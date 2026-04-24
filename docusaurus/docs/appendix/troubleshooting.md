---
sidebar_position: 7
id: troubleshooting
title: Troubleshooting
sidebar_label: Troubleshooting
---

# Troubleshooting

This page helps you quickly diagnose and fix common issues with your scripts. It covers the most frequent errors so you can restore normal operation fast and keep automations reliable.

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