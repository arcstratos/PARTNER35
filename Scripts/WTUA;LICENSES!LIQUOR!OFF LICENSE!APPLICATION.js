//WTUA:Licenses/Liquor/Off License/Application
try {
//showDebug = true;
    if (wfTask.equals("Final City Council Hearing") && wfStatus.equals("Approved"))    {
        updateFee("LIQ_009","STP_OFFSALE_LIQ","FINAL",1,"Y");
    }
}

catch (err) {
	logDebug("A JavaScript Error occured: " + err.message + " In Line " + err.lineNumber);
	}