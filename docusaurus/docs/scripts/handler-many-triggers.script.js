var motionSensor = Shelly.getDevice("x");                                    
var tempSensor = Shelly.getDevice("y");                                       
var lights = Shelly.getDevice("z");    
var ac = Shelly.getDevice("m");                                                        
                                                                                                                                                            
function handleMotion() {
    if (motionSensor.motion) {                                                                                       
        lights.on = true;                                                                                            
    } else if (motionSensor.noMotion) {
        lights.off = true;                                                                                           
    }                                                     
}                                                                                                                    
                                                            
function handleTemperature() {
    if (tempSensor.temperature > 27) {                                                                               
        ac.on = true;
    } else {                                                                                                         
        ac.off = true;                                    
    }                                                                                                                
}

function init() {                                                                                                    
    Shelly.setTriggerOnAnyChange(motionSensor, "motion", handleMotion);
    Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);                                                                                 
}                                                                                                                    
                