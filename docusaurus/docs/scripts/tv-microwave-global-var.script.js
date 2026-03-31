var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

Shelly.setTriggerOnce(tv, "o1On");
global.counter = 1; // global variable

if (global.counter == 1) {
    microwave.o1On = true;
    global.counter++;   // global.counter = global.counter + 1
}

