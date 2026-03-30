var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

Shelly.setTriggerOnce(tv, "o1On");
global.counter = 3; // global variable

if (global.counter == 3) {
    microwave.o1On = true;
}

global.counter = 4;
