try{
var safetyPlan = AInfo["Safety Plan"];

if(safetyPlan=="Yes")   {
    closeTask("Application Intake","Plan Review not Required","Plans attached, plan review not required","");
    //activateTask("Issue Permit");
    closeTask("Issue Permit","Issue Permit","Plans attached, auto issue permit","");
}

}

catch (err) {
    logDebug("An error has occurred in CTRCA:Building/Water Heater/NA/NA: failed inspection automation" + err.message);
}