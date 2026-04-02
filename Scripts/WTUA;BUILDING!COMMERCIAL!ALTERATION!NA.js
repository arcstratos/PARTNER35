try {
//showDebug = true;
    if (wfTask.equals("Permit Issuance") && wfStatus.equals("Issue Temporary Permit"))    {
        editAppSpecific("Temp CO Date",dateAdd(null,60));
    }
}

catch (err) {
	logDebug("A JavaScript Error occured: " + err.message + " In Line " + err.lineNumber);
	}