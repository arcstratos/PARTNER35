/*------------------------------------------------------------------------------------------------------/
| Program : ACA_ONLOAD_POPULATE_QUALIFIED_BY.js
| Event   : ACA_ONLOAD_POPULATE_QUALIFIED_BY
| Task:   : PRJAUT-2019-00260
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

function getAssocRecords(amendParentCapId, conType, allowedTypes, relCapConType) {

	//get contacts from amendParentCapId
	var amendParentCons = aa.people.getCapContactByCapID(amendParentCapId);
	if (!amendParentCons.getSuccess()) {
		logDebug("**WARN ACA_ONLOAD_POPULATE_CURRENT_BROKER:getAssocRecords() getCapContactByCapID(), error: " + amendParentCons.getErrorMessage());
		return false;
	}
	amendParentCons = amendParentCons.getOutput();

	var relCaps = new Array();
	for ( var cc in amendParentCons) {
		var contact = amendParentCons[cc].getCapContactModel();

		if (contact.getContactType() != conType) {
			continue;
		}

		var pm = aa.people.createPeopleModel().getOutput().getPeopleModel();
		var ccb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.CapContactDAOOracle").getOutput();
		pm.setServiceProviderCode(aa.getServiceProviderCode());
		pm.setContactSeqNumber(contact.getRefContactNumber());
		var cList = ccb.getCapContactsByRefContactModel(pm).toArray();

		for ( var j in cList) {
			var relCon = cList[j];

			if (relCon.getContactType() != relCapConType) {
				continue;
			}
			var relCapItm = aa.cap.getCap(relCon.getCapID()).getOutput();
			if (!exists(relCapItm.getCapType().getValue(), allowedTypes)) {
				continue;
			}
			relCaps.push(relCon.getCapID());
		}//for all related contacts
		break;
	}//for all contacts

	return relCaps;
}

function populateQualifiedByAsi(assocRecType) {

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

	var amendParentId = recordParents[0].getProjectID();

	//1 getAssocRecords
	var relatedRecCapIds = getAssocRecords(amendParentId, "License Holder", assocRecType, "License Holder");

	//2 find greatest new (in future)
	var maxExpTime = 0;
	var newestLicenseCapId = null;
	var existingBrokerStatusVal = "";
	for ( var rr in relatedRecCapIds) {
		var rCapId = relatedRecCapIds[rr];
		var exp = aa.expiration.getLicensesByCapID(rCapId);
		if (!exp.getSuccess() || exp.getOutput().getB1Expiration() == null) {
			logDebug("**WARN get expiration error: " + exp.getErrorMessage());
			continue;
		}

		exp = exp.getOutput();
		if (exp.getB1Expiration().getExpDate().getTime() > maxExpTime) {
			maxExpTime = exp.getB1Expiration().getExpDate().getTime();
			newestLicenseCapId = rCapId;
		}//new max
	}//for all related records

	if (newestLicenseCapId == null) {
		logDebug("**WARN newestLicenseCapId was not found...");
		return;
	}

	var expirationDate = new Date(maxExpTime);
	var expiredDays = dateDiff(new Date(), expirationDate);//Minus is past
	var expiredYears = expiredDays / 365.24; //Minus is past

	var asiGrps = cap.getAppSpecificInfoGroups();
	if (expiredYears < 0 && Math.abs(expiredYears) > 3) {
		setFieldValue("Qualified By", asiGrps, "Expired more than three years", null);
	} else {
		setFieldValue("Qualified By", asiGrps, "Expired three years or less", null);
	}
}

var cap = aa.env.getValue("CapModel");
capId = cap.getCapID();
altId = cap.getAltID();

try {
	var allowedTypes = [ "Licenses/Real Estate/Broker Individual/License", "Licenses/Real Estate/Non Prin Associate Broker/License",
			"Licenses/Real Estate/Prin Associate Broker/License"];
	populateQualifiedByAsi(allowedTypes);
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