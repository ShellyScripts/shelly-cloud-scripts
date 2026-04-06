var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

global.tvActivationCount = 1;

Shelly.setTriggerOnce(tv, "o1On", () => {
    if (global.tvActivationCount == 1) {
        microwave.o1On = true;
        global.tvActivationCount++;   // tvActivationCount + 1
    }
});

