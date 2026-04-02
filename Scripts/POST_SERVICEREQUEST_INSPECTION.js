/***************************************
* 
* POST SCRIPT FOR SERVICE REQUEST INSPECTIONS
*
*/
var thisScript = "POST_SERVICEREQUEST_INSPECTION"
try {
	function logDebugLocal(str) {
		logDebug("--" + thisScript + ": " + str)
	}
	logDebugLocal("Begin POSTSCRIPT")
	eval(getScriptText("INCLUDES_RECORD", null, false));

	////// Get Parent Enforcement Record id
	var appRecord = new Record(capId);
	var appRecordTypeArray = appRecord.getCapType().toString().split("/")
	var licList = appRecord.getParents("Enforcement/*/*/*", null, "R")
	var licRecord = (licList.length > 0) ? licList[0] : null
	var licAltId = licRecord.capId.getCustomID()
	var newLicCap = aa.cap.getCap(licRecord.capId).getOutput();

    scheduleInspectionLocal(licAltId,"Follow-Up Investigation", 14, null, "", "Scheduled from Post Script");


} catch (err) {
	logDebug("ERROR: An error occured in " + thisScript + ": " + err.message + " at line " + err.lineNumber);
	logDebug(err.stack);
}



function scheduleInspectionLocal(itemCap, iType, DaysAhead) // optional inspector ID.  This function requires dateAdd function
{
	// DQ - Added Optional 4th parameter inspTime Valid format is HH12:MIAM or AM (SR5110) 
	// DQ - Added Optional 5th parameter inspComm ex. to call without specifying other options params scheduleInspection("Type",5,null,null,"Schedule Comment");
	var inspectorObj = null;
	var inspTime = null;
	var inspComm = "Scheduled via Script";
	if (arguments.length >= 3)
		if (arguments[3] != null) {
			var inspRes = aa.person.getUser(arguments[3])
			if (inspRes.getSuccess())
				var inspectorObj = inspRes.getOutput();
		}

	if (arguments.length >= 4)
		if (arguments[4] != null)
			inspTime = arguments[4];

	if (arguments.length == 5)
		if (arguments[5] != null)
			inspComm = arguments[5];

	var schedRes = aa.inspection.scheduleInspection(itemCap, inspectorObj, aa.date.parseDate(dateAdd(null, DaysAhead)), inspTime, iType, inspComm)

	if (schedRes.getSuccess())
		logDebug("Successfully scheduled inspection : " + iType + " for " + dateAdd(null, DaysAhead));
	else
		logDebug("**ERROR: adding scheduling inspection (" + iType + "): " + schedRes.getErrorMessage());
}