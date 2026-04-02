//Check if there is a Project Number in ASI and link it as the parent
try {
    
var projectID = AInfo["Project Number"];

if (projectID != null && projectID != "") {
    
    logDebug("Project Number is not null or blank")
    addParent(projectID);

}

else {
    logDebug("No Project Number added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in ASA:Planning/Administrative/Notification/NA: failed to link child record" + err.message);
}