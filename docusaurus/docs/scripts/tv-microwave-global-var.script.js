var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

global.counter = 1; // global variable

Shelly.setTriggerOnce(tv, "o1On", () => {
    if (global.counter == 1) {
        microwave.o1On = true;
        global.counter++;   // global.counter = global.counter + 1
    }
});

