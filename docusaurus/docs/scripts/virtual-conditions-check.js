var myTextGroup = Virtual.getDevice("x"); // my text group
var myNumberGroup = Virtual.getDevice("y"); // my number group
var myboolean = Virtual.getDevice("z"); // myBoolean
var button = Virtual.getDevice("m"); // Button

function virtualDevicesActivity(){
  var condition = myTextGroup.mytext == "Test" &&
                  myNumberGroup.mynumber > 17.0 &&
                  myboolean.trueFalse == true &&
                  button.pressedThreeTimes;

  if(condition) {
    Shelly.logActivity();
  }
}

Shelly.setTriggerOnce(myTextGroup, "mytext == Test", virtualDevicesActivity);
Shelly.setTriggerOnce(myNumberGroup, "mynumber > 17.0", virtualDevicesActivity);
Shelly.setTriggerOnce(myboolean, "trueFalse == true", virtualDevicesActivity);
Shelly.setTriggerOnce(button, "testVirtualButton", pressedThreeTimes, virtualDevicesActivity);