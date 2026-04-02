/*------------------------------------------------------------------------------------------------------/
| Program : ACA_AFTER_ASSOC_BROKER_PAGE_NAV.js
| Event   : ACA_AFTER_ASSOC_BROKER_PAGE_NAV
| Task:   : PRJAUT-2019-00248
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

function getAssocRecords(itmCap, conTypes, allowedTypes, relCapConType) {

	var contactsGroup = itmCap.getContactsGroup();

	if (contactsGroup == null || contactsGroup.size() == 0) {
		return [];
	}

	var relCaps = new Array();

	for (var cc = 0; cc < contactsGroup.size(); cc++) {
		var contact = contactsGroup.get(cc);

		if (conTypes.indexOf("" + contact.getContactType()) < 0) {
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

function populateExistingBrokerStatus(asiValue) {

	//don't populate if not empty
	if (asiValue && asiValue != null && asiValue != "") {
		return;
	}

	//1- get License records where License Holder = current Applicant
	var allowedTypes = [ 'Licenses/Real Estate/Prin Associate Broker/License', 'Licenses/Real Estate/Non Prin Associate Broker/License',
			'Licenses/Real Estate/Broker Individual/License' ];

	var allowedConTypes = [];
	if (appTypeString == "Licenses/Real Estate/Broker Individual/Application") {
		allowedConTypes = [ "Entity Information - Individual" ];
	} else {
		allowedConTypes = [ "Applicant" ];
	}
	var relatedRecords = getAssocRecords(cap, allowedConTypes, allowedTypes, "License Holder");

	//2- get newest license (expiration date in future)
	var maxExpTime = 0;
	var newestLicenseCapId = null;
	var existingBrokerStatusVal = "";
	for ( var rr in relatedRecords) {
		var rCapId = relatedRecords[rr];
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

	//3- populate 'Existing Broker Status'
	if (newestLicenseCapId == null) {
		existingBrokerStatusVal = "New";
	} else {
		var newestLicenseCap = aa.cap.getCap(newestLicenseCapId).getOutput();
		var licCapStatus = newestLicenseCap.getCapStatus();

		if (matches(licCapStatus, "Active", "Active - Court Stay", "Active - Renewal Exempt", "Limited", "Disciplinary Limited", "Voluntary Limited")) {
			existingBrokerStatusVal = "Active";
		} else {
			var threeYearAgo = new Date();
			threeYearAgo.setHours(0, 0, 0, 0);
			threeYearAgo.setFullYear(threeYearAgo.getFullYear() - 3);

			if (maxExpTime >= threeYearAgo.getTime()) {
				// if maxExpTime is more recent or equal to 3 years ago
				existingBrokerStatusVal = "Lapsed Three and Under";
			} else {
				existingBrokerStatusVal = "Lapsed Over Three";
			}

		}//Lapsed or Late Renewal
	}//newest license record found

	var newAsiGroups = setFieldValue("Existing Broker Status", asiGrps, existingBrokerStatusVal, null);
}

var cap = aa.env.getValue("CapModel");
capId = cap.getCapID();
altId = cap.getAltID();
appTypeString = cap.getCapType().toString();

var asiGrps = cap.getAppSpecificInfoGroups();
var parentId = cap.getParentCapID();

try {
	var asiExistingBrokerVal = getFieldValue("Existing Broker Status", asiGrps, "RE OBTAINED BY");
	populateExistingBrokerStatus(asiExistingBrokerVal);
} catch (err) {
	logDebug("**WARN error in pageflow script ACA_AFTER_ASSOC_BROKER_PAGE_NAV : " + err);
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