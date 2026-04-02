//Check for inspection time, if scheduled after 5pm add after hours inspection fee

try{
    var inspObj = aa.inspection.getInspection(capId, inspId).getOutput();
    var pim = inspObj.getInspection();
    inspSchedTime = pim.getScheduledTime2();
    inspAMPM = pim.getScheduledTime();
    logDebug("inspSchedTime:" + inspSchedTime);
    logDebug("inspAMPM:" + inspAMPM);
    if(inspSchedTime > "5:00" && inspAMPM == "PM")    {
       logDebug("Inspection scheduled after regular business hours");
       addFee("BLDGGEN06","BLDG_GENERAL","FINAL",1,"N");
       }    
       else {
       logDebug("Inspection scheduled during regular business hours");
       }
}
                                   
catch (err){
    	logDebug("An error has occurred in ISA:Building/Commercial/New/NA: failed inspection automation" + err.message);
}