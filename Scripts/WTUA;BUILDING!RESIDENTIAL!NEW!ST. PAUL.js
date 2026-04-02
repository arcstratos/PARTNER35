//WTUA:Building/Residential/New/St. Paul
try {
//showDebug = true;
    if (wfTask.equals("Permit Issuance") && wfStatus.equals("Issued"))    {
        createChild("Building","Residential","Electrical","NA",capName);
        createChild("Building","Residential","Mechanical","NA",capName);
        createChild("Building","Residential","Plumbing","NA",capName);
    }
}

catch (err) {
	logDebug("A JavaScript Error occured: " + err.message + " In Line " + err.lineNumber);
	}