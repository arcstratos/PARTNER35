/***************************************
* 
* Common functionality for Post License Issuance
*
*/
var thisScript = "POST_LICENSE_ISSUE_BLD_ELEVATOR"
try {
	function logDebugLocal(str) {
		logDebug("--" + thisScript + ": " + str)
	}
	logDebugLocal("Begin POSTSCRIPT")
	eval(getScriptText("INCLUDES_RECORD", null, false));


    var parentCapId = getParent();
    if (wfTask.equals("Permit Issuance") && wfStatus.equals("Issued"))    {
	scheduleInspect(parentCapId,'Bi-Annual Inspection', 730);
    }
    


	

} catch (err) {
	logDebug("ERROR: An error occured in " + thisScript + ": " + err.message + " at line " + err.lineNumber);
	logDebug(err.stack);
}
