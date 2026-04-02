//Check if there is a License Number in ASI and link it as the parent
try {
    
var licNum = AInfo["License Number"];

if (licNum != null && licNum != "") {
    
    logDebug("License Number is not null or blank")
    addParent(licNum);

}
       
    
else {
    logDebug("No license added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in RentalHousing/Reporting/Tax/Montly Tax Return: failed to link child record" + err.message);
}