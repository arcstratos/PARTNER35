/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_POPULATE_MODIFICATION_NAME.js
| Event			: Page Flow script
| SMS			: PRJAUT-2019-00012 - Name Modification Standalone US#1
| Created by	: Asma'a Taijoon
| Created at	: 03/02/2019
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
var useAppSpecificGroupName = false; // Use Group name when populating App
// Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task
// Specific Info Values
var cancel = false;
/*------------------------------------------------------------------------------------------------------/
 | END User Configurable Parameters 
 /------------------------------------------------------------------------------------------------------*/
var startDate = new Date();
var startTime = startDate.getTime();
var message = ""; // Message String
var debug = ""; // Debug String
var br = "<BR>"; // Break Tag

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
var capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");
var parentCapId = cap.getParentCapID();
/*------------------------------------------------------------------------------------------------------/
 | Start ACA_POPULATE_MODIFICATION_NAME
 /-----------------------------------------------------------------------------------------------------*/
try {
	if (parentCapId != null && parentCapId != "") {
		var recordContact = getContactByType("License Holder", parentCapId);

		if (!recordContact || recordContact == null || recordContact == "") {
			logDebug("**WARN no (License Holder) or (License Holder) is empty or null. ");
		} else {
			var firstName = recordContact.getFirstName();
			var middleName = recordContact.getMiddleName();
			var lastName = recordContact.getLastName();
			if (middleName == "" || middleName == null) {
				middleName = "";
			}

			if (firstName != null && lastName != null) {
				var fullName = firstName + " " + middleName + " " + lastName;
				var olduseAppSpecificGroupName = useAppSpecificGroupName;
				useAppSpecificGroupName = true;
				editAppSpecific4ACA("NAME MODIFICATION.Current Name", fullName);
				useAppSpecificGroupName = olduseAppSpecificGroupName;
			} else {
				logDebug("first name Or middle name Or last name Null Or Empty");
			}
		}
	}
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_POPULATE_MODIFICATION_NAME
 /-----------------------------------------------------------------------------------------------------*/