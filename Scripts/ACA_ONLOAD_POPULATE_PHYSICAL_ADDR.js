/*------------------------------------------------------------------------------------------------------/
| Program : ACA_ONLOAD_POPULATE_PHYSICAL_ADDR.js
| Event   : ACA_ONLOAD_POPULATE_PHYSICAL_ADDR
| Task:   : PRJAUT-2020-00012
|
| Author  : Yazan Barghouth
| Date : 2/2/2020
|
| Notes   :
|
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
| START User Configurable Parameters
|
|     Only variables in the following section may be changed.  If any other section is modified, this
|     will no longer be considered a "Master" script and will not be supported in future releases.  If
|     changes are made, please add notes above.
/------------------------------------------------------------------------------------------------------*/
var showMessage = false; // Set to true to see results in popup window
var showDebug = false; // Set to true to see debug messages in popup window
var useAppSpecificGroupName = false; // Use Group name when populating App Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task Specific Info Values
var cancel = false;
/*------------------------------------------------------------------------------------------------------/
| END User Configurable Parameters
/------------------------------------------------------------------------------------------------------*/
var startDate = new Date();
var startTime = startDate.getTime();
var message = ""; // Message String
var debug = ""; // Debug String
var br = "<BR>"; // Break Tag
var capId;
var altId;
var appTypeString;

var useSA = false;
var SA = null;
var SAScript = null;
var bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_FOR_EMSE");
if (bzr.getSuccess() && bzr.getOutput().getAuditStatus() != "I") {
	useSA = true;
	SA = bzr.getOutput().getDescription();
	bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_INCLUDE_SCRIPT");
	if (bzr.getSuccess()) {
		SAScript = bzr.getOutput().getDescription();
	}
}

if (SA) {
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", SA));
	eval(getScriptText(SAScript, SA));
} else {
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
}

eval(getScriptText("INCLUDES_CUSTOM"));

function getScriptText(vScriptName) {
	var servProvCode = aa.getServiceProviderCode();
	if (arguments.length > 1)
		servProvCode = arguments[1]; // use different serv prov code
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		var emseScript = emseBiz.getScriptByPK(servProvCode, vScriptName, "ADMIN");
		return emseScript.getScriptText() + "";
	} catch (err) {
		return "";
	}
}

//function setFieldValue(fieldName, asiGroups, value, subGroup) {
//	if (asiGroups == null) {
//		return null;
//	}
//
//	var iteGroups = asiGroups.iterator();
//	while (iteGroups.hasNext()) {
//		var group = iteGroups.next();
//		if (subGroup && subGroup != "") {
//			if (group.getGroupName().toUpperCase() != subGroup.toUpperCase()) {
//				continue;
//			}
//		}
//		var fields = group.getFields();
//		if (fields != null) {
//			var iteFields = fields.iterator();
//			while (iteFields.hasNext()) {
//				var field = iteFields.next();
//				if (fieldName == field.getCheckboxDesc()) {
//					field.setChecklistComment(value);
//					group.setFields(fields);
//				}
//			}
//		}
//	}
//	return asiGroups;
//}

function populatePhysicalAddressFromParent(parentRecID) {

	if (!parentRecID) {
		var recordParents = aa.cap.getProjectByChildCapID(capId, "Amendment", "");
		if (!recordParents.getSuccess()) {
			logDebug("**WARN ACA_ONLOAD_POPULATE_CURRENT_BROKER: get amend parent failed, error: " + recordParents.getErrorMessage());
			return false;
		}

		recordParents = recordParents.getOutput();
		if (recordParents.length == 0) {
			logDebug("**WARN ACA_ONLOAD_POPULATE_CURRENT_BROKER: no amend parents found!");
			return false;
		}

		parentRecID = recordParents[0].getProjectID();
	}

	var asiFields = [ "Branch Address Line 1", "Branch Address Line 2", "Branch Address Line 3", "Branch City", "Branch State", "Branch ZIP Code" ];
	var parentAsis = [];
	loadAppSpecific(parentAsis, parentRecID);
	for ( var ff in asiFields) {
		var asiVal = parentAsis[asiFields[ff]];
		editAppSpecific4ACA(asiFields[ff], asiVal);
	}//for all asiFields
}

var cap = aa.env.getValue("CapModel");
var parentCapId = cap.getParentCapID();
capId = cap.getCapID();
altId = cap.getAltID();
appTypeString = cap.getCapType().toString();

//2/2/2020 Yazan: PRJAUT-2020-00012 US#1
try {
	populatePhysicalAddressFromParent(parentCapId);
} catch (err) {
	logDebug("**WARN error in pageflow script ACA_ONLOAD_POPULATE_PHYSICAL_ADDR : " + err);
}
// ------------------ ------------------------------------------ -------------------------------
//2/2/2020 Yazan:
//this was copied from script ACA_POPULATE_COUNTY,
//Originally Created by: Lily Cheng PRJAUT-2018-01307 US#4
//because Relicensure pageflow (onload) needs to do this part and the physical address part
try {
	var olduseAppSpecificGroupName = useAppSpecificGroupName;
	useAppSpecificGroupName = true;

	logDebug("ParentCapId: " + parentCapId);
	var asiLabel = "COUNTY.County";
	if (parentCapId != null && parentCapId != "") {
		logDebug("Filling in County value from Parent ASI: " + asiLabel);
		var county = ""+getAppSpecific(asiLabel, parentCapId);
		logDebug("County value: " + county);
		editAppSpecific4ACA(asiLabel, county.trim());
		logDebug("Finished updating ASI field.");
	}

	useAppSpecificGroupName = olduseAppSpecificGroupName;
} catch (ex) {
	//aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}

if (debug.indexOf("**ERROR") > 0) {
	aa.env.setValue("ErrorCode", "1");
	aa.env.setValue("ErrorMessage", debug);
} else {
	if (cancel) {
		aa.env.setValue("ErrorCode", "-2");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	} else {
		aa.env.setValue("ErrorCode", "0");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	}
}