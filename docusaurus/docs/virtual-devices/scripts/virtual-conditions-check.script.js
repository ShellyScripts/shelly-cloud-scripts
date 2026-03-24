var myTextGroup = Virtual.getDevice("x"); // my text group
var myNumberGroup = Virtual.getDevice("y"); // my number group
var myboolean = Virtual.getDevice("z"); // myBoolean
var button = Virtual.getDevice("m"); // Button

myTextGroup.setTriggerOnce("mytext == Test");
myNumberGroup.setTriggerOnce("mynumber > 17.0");
myboolean.setTriggerOnce("trueFalse == true");
button.setTriggerOnce("testVirtualButton == pressedThreeTimes");

var condition = myTextGroup.mytext == "Test" &&
                myNumberGroup.mynumber > 17.0 &&
                myboolean.trueFalse == true &&
                button.pressedThreeTimes;

if(condition) {
  Shelly.logActivity("1s");
}