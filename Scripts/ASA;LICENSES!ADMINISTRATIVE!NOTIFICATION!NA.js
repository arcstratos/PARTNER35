//Check if there is a Project Number in ASI and link it as the parent
try {
    
var licenseID = AInfo["License Number"];

if (licenseID != null && licenseID != "") {
    
    logDebug("License ID is not null or blank")
    addParent(licenseID);

}

else {
    logDebug("No License Number added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in ASA:Licenses/Administrative/Notification/NA: failed to link child record" + err.message);
}