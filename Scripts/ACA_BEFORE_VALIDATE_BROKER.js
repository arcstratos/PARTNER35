/*------------------------------------------------------------------------------------------------------/
| Program : ACA_BEFORE_VALIDATE_BROKER.js
| Event   : ACA_BEFORE_VALIDATE_BROKER
| Task:   : main task (PRJAUT-2019-00246),
|            SUB-TASKS: PRJAUT-2019-00257 + PRJAUT-2019-00258 + PRJAUT-2019-00259
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|
| Author  : Yazan Barghouth
| Date : 9/22/2019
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

var cap = aa.env.getValue("CapModel");
capId = cap.getCapID();
altId = cap.getAltID();
var parentId = cap.getParentCapID();
var asiGrps = cap.getAppSpecificInfoGroups();

try {
	var allowedTypesAry = [];
	var allowedStatusesAry = [];
	var asiFieldName = "";
	var exisitngPrinABroker = null;

	var currCapType = cap.getCapType().getValue();
	var validationMsg = "";
	var validationMsgPrefix = "The supplied Employing Broker is not Valid: ";

	if (currCapType == "Licenses/Real Estate/Employee Management/Employee Approval") {
		//PRJAUT-2019-00257 US #1
		allowedTypesAry = [ "Licenses/Real Estate/Broker Company/License", "Licenses/Real Estate/Broker Individual/License" ];
		allowedStatusesAry = [ "Active" ];
		asiFieldName = "Broker License Number";

		var asiBrokerLicNum = getFieldValue(asiFieldName, asiGrps);
		validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, allowedStatusesAry);

	} else if (currCapType == "Licenses/Real Estate/Salesperson/Relicensure" || currCapType == "Licenses/Real Estate/Non Prin Associate Broker/Relicensure") {
		//PRJAUT-2019-00258 US #1
		allowedTypesAry = [ "Licenses/Real Estate/Broker Company/License", "Licenses/Real Estate/Broker Individual/License" ];
		allowedStatusesAry = [ "Active" ];
		asiFieldName = "Broker License Number";
		var asiBrokerLicNum = getFieldValueWithSubgroupName(asiFieldName, asiGrps, "NEW EMPLOYING BROKER");
		validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, allowedStatusesAry);

	} else if (currCapType == "Licenses/Real Estate/Prin Associate Broker/Relicensure") {
		//PRJAUT-2019-00258 US #2
		allowedStatusesAry = [];//any

		asiFieldName = "Broker License Number";
		var asiBrokerLicNum = getFieldValueWithSubgroupName(asiFieldName, asiGrps, "BROKEPA EMPLOYING BROKER REL");
		//if (asiBrokerLicNum != null && asiBrokerLicNum != "") {
		allowedTypesAry = [ "Licenses/Real Estate/Broker Company/License" ];
		validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, allowedStatusesAry);
		validationMsgPrefix = "The supplied Employing Broker License number is not valid: ";
		//} 
		/*else {
			allowedTypesAry = [ "Licenses/Real Estate/Broker Company/Application" ];
			asiFieldName = "Broker Application Number";
			asiBrokerLicNum = getFieldValueWithSubgroupName(asiFieldName, asiGrps, "BROKEPA EMPLOYING BROKER");
			validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, allowedStatusesAry);
			validationMsgPrefix = "The supplied Employing Broker Application number is not valid: ";
		}*/
	} else if (currCapType == "Licenses/Real Estate/Prin Associate Broker/Application") {
		var asiBrokerValidType = getFieldValueWithSubgroupName("Broker Information", asiGrps, "");
		var asiBrokerLicNum = getFieldValueWithSubgroupName("Broker License Number", asiGrps, "");
		var asiBrokerAppNum = getFieldValueWithSubgroupName("Broker Application Number", asiGrps, "");

		if (asiBrokerValidType == "Broker License Number") {
			allowedTypesAry = [ "Licenses/Real Estate/Broker Company/License" ];
			validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, ["Active", "Lapsed", "Lapsed - Court Stay", "Lapsed - Limited", "Lapsed - Voluntary Limited"]);
			validationMsgPrefix = "The supplied Employing Broker License number is not valid: ";
		} 
		else if (asiBrokerValidType == "Broker Application Number") {
			allowedTypesAry = [ "Licenses/Real Estate/Broker Company/Application" ];
			validationMsg = validateBrokerRecord(asiBrokerAppNum, allowedTypesAry, []);
			validationMsgPrefix = "The supplied Employing Broker Application number is not valid: ";
		}
	} else if (currCapType == "Licenses/Real Estate/Employee Management/Transfer") {
		//PRJAUT-2019-00259 US #1
		allowedStatusesAry = [ "Active" ];
		allowedTypesAry = [ "Licenses/Real Estate/Broker Company/License", "Licenses/Real Estate/Broker Individual/License" ];
		asiFieldName = "Broker License Number";

		asiBrokerLicNum = getFieldValueWithSubgroupName(asiFieldName, asiGrps, "NEW EMPLOYING BROKER");
		validationMsg = validateBrokerRecord(asiBrokerLicNum, allowedTypesAry, allowedStatusesAry);
	}

	if (validationMsg != null && validationMsg != "") {
		cancel = true;
		showMessage = true;
		comment(validationMsgPrefix + validationMsg);
	}
	if (exisitngPrinABroker != null) {
		var bureauContactPhone = lookup("Reporting Information Standards","Bureau Contact Phone");
		showMessage = true;
		cancel = true;
		comment("The following license or application number is already associated with this account and you cannot submit additional Principal Associate Broker applications for this Broker Company. Please contact the Bureau of Professional Licensing at " + bureauContactPhone + " if you have any questions. Related License or Application Number: " + exisitngPrinABroker);
	}
} catch (err) {
	logDebug("**WARN error in pageflow script ACA_BEFORE_VALIDATE_BROKER : " + err);
}

function validateBrokerRecord(recCapIdStr, allowedTypes, allowedStatuses) {
	if (!recCapIdStr || recCapIdStr == null || recCapIdStr == "") {
		return "Value can't be empty";
	}

	var brkerCapId = aa.cap.getCapID(recCapIdStr);
	if (!brkerCapId.getSuccess()) {
		return recCapIdStr + " record not found";
	}
	brkerCapId = brkerCapId.getOutput();
	var brkerCap = aa.cap.getCap(brkerCapId);
	if (!brkerCap.getSuccess()) {
		return "Could not get Broker details";
	}
	brkerCap = brkerCap.getOutput();

	//check broker record type
	if (!exists(brkerCap.getCapType().getValue(), allowedTypes)) {
		return "Incorrect Type";
	}
 
	appTypeArray = ""+brkerCap.getCapType().getValue();
	if (appMatch("Licenses/Real Estate/*/Application", brkerCapId)) {
		var validateLicenseType = appTypeArray.replace("/Application", "/License");
		var parentCapId = getParentByCapId(brkerCapId);

		if (appMatch(validateLicenseType, parentCapId)) {
			return "Broker Application "+ recCapIdStr + " is already issued, please use the Broker License Number"
		}
	}

	//check is Active?
	if (allowedStatuses && allowedStatuses.length > 0 && !exists(brkerCap.getCapStatus(), allowedStatuses)) {
		return "not Active";
	}

	return "";//all is OK
}

function getFieldValueWithSubgroupName(fieldName, asiGroups, subGroup) {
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
					return field.getChecklistComment();
				}
			}
		}
	}
	return null;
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