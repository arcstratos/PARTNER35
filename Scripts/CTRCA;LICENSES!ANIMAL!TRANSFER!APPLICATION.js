//CTRCA:Licenses/Animal/Transfer/Application
//Check if there is a License Number in ASI and link it as the parent
try {
    
var licNumb = AInfo["Transfer to License Number"];

if (licNumb != null && licNumb != "") {
    
    logDebug("Transfer to License Number is not null or blank")
    addParent(licNumb);

}

else {
    logDebug("No 'Transfer to License Number' added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in CTRCA:Licenses/Animal/Transfer/Application: failed to link child record" + err.message);
}

try {
    
var applicantLicNumb = AInfo["Applicant License Number"];

if (applicantLicNumb != null && applicantLicNumb != "") {
    
    logDebug("Applicant License Number is not null or blank")
    addParent(applicantLicNumb);

}

else {
    logDebug("No 'Applicant License Number' added as a parent record");
}

}

catch (err){
    	logDebug("An error has occurred in CTRCA:Licenses/Animal/Transfer/Application: failed to link child record" + err.message);
}