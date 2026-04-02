/*------------------------------------------------------------------------------------------------------/
| Program : ACA_ONLOAD_POPULATE_CURRENT_BROKER.js
| Event   : ACA_ONLOAD_POPULATE_CURRENT_BROKER
| Task    : PRJAUT-2019-00247
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|
| Author  : Yazan Barghouth
| Date : 9/18/2019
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

function setFieldValue(fieldName, asiGroups, value, subGroup) {

	if (asiGroups == null) {
		return null;
	}
	var iteGroups = asiGroups.iterator();
	while (iteGroups.hasNext()) {
		var group = iteGroups.next();

		if (subGroup && subGroup != "") {
			if (group.getGroupName().toUpperCase() != subGroup.toUpperCase()) {
				continue;
			}
		}

		var fields = group.getFields();
		if (fields != null) {
			var iteFields = fields.iterator();
			while (iteFields.hasNext()) {
				var field = iteFields.next();
				if (fieldName == field.getCheckboxDesc()) {
					field.setChecklistComment(value);
					group.setFields(fields);
				}
			}
		}
	}

	return asiGroups;
}

function copyAsiFromRecordToCurrent4ACA(srcCapId, destSubGrpName) {

	var recAsiVals = [];
	useAppSpecificGroupName = true;
	loadAppSpecific(recAsiVals, srcCapId);
	useAppSpecificGroupName = false;

	if (recAsiVals.length == 0) {
		logDebug("**WARN copyAsiFromRecordToCurrent4ACA() :: could not load ASI of record " + srcCapId);
	}

	var asiGroups = cap.getAppSpecificInfoGroups();
	var fldNames = [ "Broker License Number", "Broker Name", "Broker License Status", "Broker Expiration Date", "Address Line 1", "Address Line 2", "Address Line 3", "City",
			"State", "ZIP Code", "Start Date" ];

	for ( var ff in fldNames) {
		setFieldValue(fldNames[ff], asiGroups, recAsiVals["LIC EMPLOYING BROKER." + fldNames[ff]], destSubGrpName);
	}
}

var cap = aa.env.getValue("CapModel");
var parentId = cap.getParentCapID();
capId = cap.getCapID();
altId = cap.getAltID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");

try {
	var parentCapItem = aa.cap.getCap(parentId);
	if (parentCapItem.getSuccess()) {
		parentCapItem = parentCapItem.getOutput();

		if (parentCapItem.getCapStatus() != "No Employer") {
			if (cap.getCapType().getValue() == "Licenses/Real Estate/Employee Management/Transfer") {
				if (appMatch("Licenses/Real Estate/Salesperson/License", parentId) || appMatch("Licenses/Real Estate/Non Prin Associate Broker/License", parentId)) {
					copyAsiFromRecordToCurrent4ACA(parentId, "LIC EMPLOYING BROKER");
				}
			} else if (cap.getCapType().getValue() == "Licenses/Real Estate/Prin Associate Broker/Relicensure") {
				copyAsiFromRecordToCurrent4ACA(parentId, "BROKEPA EMPLOYING BROKER REL");
			}
			else if (cap.getCapType().getValue() == "Licenses/Real Estate/Salesperson/Renewal") {
				copyAsiFromRecordToCurrent4ACA(parentId, "REN EMPLOYING BROKER");
			}
			else if (cap.getCapType().getValue() == "Licenses/Real Estate/Non Prin Associate Broker/Renewal") {
				copyAsiFromRecordToCurrent4ACA(parentId, "REN EMPLOYING BROKER");
			}
			else if (cap.getCapType().getValue() == "Licenses/Real Estate/Prin Associate Broker/Renewal") {
				copyAsiFromRecordToCurrent4ACA(parentId, "REN EMPLOYING BROKER");
			}
		}
	} else {
		logDebug("**WARN could not get parent CAP " + parentCapItem.getErrorMessage());
	}
} catch (err) {
	logDebug("**WARN error in pageflow script ACA_ONLOAD_POPULATE_CURRENT_BROKER : " + err);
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
