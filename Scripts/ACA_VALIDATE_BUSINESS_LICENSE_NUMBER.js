/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_VALIDATE_BUSINESS_LICENSE_NUMBER.js
| Event			: Page Flow script
| SMS			: PRJAUT-2018-00941 - Pharmacist In Charge - Pharmacy US #4
| Created by	: Asma'a Taijoon
| Created at	: 07/01/2019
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
var asiGroups = cap.getAppSpecificInfoGroups();
var capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");

/*------------------------------------------------------------------------------------------------------/
 | Start ACA_VALIDATE_BUSINESS_LICENSE_NUMBER
 /-----------------------------------------------------------------------------------------------------*/
try {
	var parentCapId = getParentByCapId(capId);

	var busLicNum = getFieldValue("Business License Number", asiGroups);
	var busName = getFieldValue("Business Name", asiGroups);
	var reason = getFieldValue("Reason", asiGroups);

	//load ASI table
	var tableName = "PIC HISTORY PHARMACIST";
	var asitArray = loadASITable(tableName, parentCapId);
	if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
		var found = false;
		var name = "";
		for (i in asitArray) {
			var licNumber = asitArray[i]["License Number"].fieldValue;
			var endDate = asitArray[i]["End Date"].fieldValue;
			name = asitArray[i]["Name"].fieldValue;
			if (busLicNum + "" == licNumber + "" && (endDate == null || endDate == "")) {
				found = true;
				break;
			}
		}
		if (found == true) {
			var olduseAppSpecificGroupName = useAppSpecificGroupName;
			useAppSpecificGroupName = true;
			editAppSpecific4ACA("PIC REMOVAL REQUEST.Business Name", name);
			useAppSpecificGroupName = olduseAppSpecificGroupName;
		} else {
			aa.env.setValue("ErrorCode", "-1");
			aa.env.setValue("ErrorMessage", "You must enter valid license number.");
		}
	}
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_VALIDATE_BUSINESS_LICENSE_NUMBER
 /-----------------------------------------------------------------------------------------------------*/
function getFieldValue(fieldName, asiGroups) {
	if (asiGroups == null) {
		return null;
	}

	var iteGroups = asiGroups.iterator();
	while (iteGroups.hasNext()) {
		var group = iteGroups.next();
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