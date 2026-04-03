var motionSensor = Shelly.getDevice("x");                                    
var tempSensor = Shelly.getDevice("y");                                       
var lights = Shelly.getDevice("z");    
var ac = Shelly.getDevice("m");                                                        
                                                                                                                                                            
function handleMotion() {
    lights.on = true;                                                        
}                                                                                                                    
                                                            
function handleTemperature() {
    if (tempSensor.temperature > 27) {                                                                               
        ac.on = true;
    } else {                                                                                                         
        ac.off = true;                                    
    }                                                                                                                
}

Shelly.setTriggerOnce(motionSensor, "motion", handleMotion);
Shelly.setRepeatedTrigger(tempSensor, "temperature > 27", handleTemperature);                                                                                                                     
                