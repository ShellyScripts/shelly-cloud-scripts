var microwave = Shelly.getDevice("x"); // Microwave
var tv = Shelly.getDevice("y"); // TV

global.tvActivationCount = 0;

function toggleMicrowave(){
    global.tvActivationCount++;   // tvActivationCount + 1
    if (global.tvActivationCount == 1) {
        microwave.o1On = true;
    } else if (global.tvActivationCount == 2){
        microwave.o1On = false;
        global.tvActivationCount = 0;
    }
}

Shelly.setTriggerOnce(tv, "o1On", toggleMicrowave);