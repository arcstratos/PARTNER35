//WTUA:Licenses/Liquor/License District Council Form/Application
try {
//showDebug = true;
    if (wfTask.equals("City Council Approval") && wfStatus.equals("Approved - Submit Additional Documents and Pay Fees"))    {
        updateFee("LIQ_009","STP_OFFSALE_LIQ","FINAL",1,"Y");
    }
}

catch (err) {
	logDebug("A JavaScript Error occured: " + err.message + " In Line " + err.lineNumber);
	}