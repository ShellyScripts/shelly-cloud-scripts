var myTextGroup = Virtual.getDevice("x"); // my text group
var myNumberGroup = Virtual.getDevice("y"); // my number group
var myboolean = Virtual.getDevice("z"); // myBoolean
var button = Virtual.getDevice("m"); // Button

function handleActivity(){
  var condition = myTextGroup.mytext == "Test" &&
                  myNumberGroup.mynumber > 17.0 &&
                  myboolean.trueFalse == true &&
                  button.pressedThreeTimes;

  if(condition) {
    Shelly.logActivity("1s");
  }
}

Shelly.setTriggerOnce(myTextGroup, "mytext == Test", handleActivity);
Shelly.setTriggerOnce(myNumberGroup, "mynumber > 17.0", handleActivity);
Shelly.setTriggerOnce(myboolean, "trueFalse == true", handleActivity);
Shelly.setTriggerOnce(button, "testVirtualButton", pressedThreeTimes, handleActivity);