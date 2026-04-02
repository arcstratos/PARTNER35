/*------------------------------------------------------------------------------------------------------/
| 		***************** Note - this script is not being used and is not tested *****************
| Program : ACA_UPDATE_AMENDMENT_CUSTOM_FIELDS.js
| Event   : ACA Page Flow Template
|  
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|			CUSTOM SCRIPT - Nickie Albert
|
| Client  : MILARA
|
| Notes   :Record Types: 
|			Licenses/Health/Reinstatement Reclassification/NA	
|			Licenses/Nursing/Relicensure/NA
|
|		Populate Custom fields with information from Parent license:
|			License Type
|			License Number   
|			License Expiration Date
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
var parentId = cap.getParentCapID();

// page flow custom code begin

var thisCapModel = getIncompleteCapId();

var parentCapId = getParentByCapId(thisCapModel);
var parentAltId = parentCapId.getCustomID();
var prefix = parentAltId.substring(0, 2);
var thisExpDate = returnExpDateMMDDYYYY(parentCapId);

if (prefix == "LP"){
	editAppSpecific("License Type", "Licensed Practical Nurse License" );
}
if (prefix == "RN"){
	editAppSpecific("License Type", "Registered Nurse License" );
}
editAppSpecific("License Number", parentAltId);
editAppSpecific("License Expiration Date", thisExpDate);

// functions

function returnExpDateMMDDYYYY(itemCap){
var b1ExpResult = aa.expiration.getLicensesByCapID(itemCap);
	if(b1ExpResult.getSuccess()){
		b1Exp = b1ExpResult.getOutput();
		if(b1Exp != null){
			var tmpDate = b1Exp.getExpDate();
			var jsDate = convertDate(tmpDate);
			var expDate = jsDateToMMDDYYYY(jsDate);
		}
	}else{
		logDebug("No expiration info found.");
	}
return expDate;
}

// page flow custom code end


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
