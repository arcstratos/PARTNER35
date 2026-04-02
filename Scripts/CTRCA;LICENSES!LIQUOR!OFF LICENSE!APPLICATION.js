try {
    
var permitNo = AInfo["permit no."];

if (permitNo != null && permitNo != "") {
    
    logDebug("Permit Number is not null or blank")
    addParent(permitNo);

}

else {
    logDebug("No Permit Number added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in CTRCA:LICENSES/LIQUOR/OFF LICENSE/APPLICATION: failed to link child record" + err.message);
}