var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

tv.setTriggerOnce("o1On");
global.counter = 3; // global variable

if (global.counter == 3) {
    microwave.o1On = true;
}

global.counter = 4;
