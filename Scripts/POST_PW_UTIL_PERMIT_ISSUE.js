/***************************************
* 
* Post Permit Issuance for Austin Demo
*
*/
var thisScript = "POST_PW_UTIL_PERMIT_ISSUE"
try {
	function logDebugLocal(str) {
		logDebug("--" + thisScript + ": " + str)
	}
	logDebugLocal("Begin POSTSCRIPT")
	eval(getScriptText("INCLUDES_RECORD", null, false));

	////// Get Parent License id
	var appRecord = new Record(capId);
	var appRecordTypeArray = appRecord.getCapType().toString().split("/")
	var parentList = appRecord.getParents("PublicWorks" + "/" + "Excavation" + "/" + "NA" + "/NA", null, "R")
	var parentRecord = (parentList.length > 0) ? parentList[0] : null

    copyContacts(capId, parentRecord.capId);
	

} catch (err) {
	logDebug("ERROR: An error occured in " + thisScript + ": " + err.message + " at line " + err.lineNumber);
	logDebug(err.stack);
}
