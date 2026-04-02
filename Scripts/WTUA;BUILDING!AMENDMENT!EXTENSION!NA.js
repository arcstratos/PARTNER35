var extensionTime = AInfo["Extension Time"];
var parentCap = getParents("Building/Residential/Alteration/NA");

logDebug("extensionTime = " + extensionTime);
logDebug("parentCap = " + parentCap);
logDebug("parentCapID = " + parentCapId);

try {
    if (wfTask.equals("Modification Review") && wfStatus.equals("Modification Request Approved"))    {
        if(extensionTime == "3 Months"){
            editAppSpecific("Temp CO Date ",dateAdd(null,90),parentCapId);
           }
        else if (extensionTime == "6 Months"){
            editAppSpecific("Temp CO Date ",dateAdd(null,180),parentCapId);
           }
        else if (extensionTime == "12 Months"){
            logDebug("Extend Permit Expiration 12 months");
            editAppSpecific("Temp CO Date ",dateAdd(null,365),parentCapId);

           }
        else {
            logDebug("No change to Permit Expiration Date");
        }
    }
}

catch (err) {
	logDebug("A JavaScript Error occured in WTUA:Building/Amendment/Extension/NA: " + err.message + " In Line " + err.lineNumber);
	}