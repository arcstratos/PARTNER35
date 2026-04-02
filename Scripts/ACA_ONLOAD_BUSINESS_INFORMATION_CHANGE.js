/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_ONLOAD_BUSINESS_INFORMATION_CHANGE.js
| Event			: Pageflow script
| SMS			: PRJAUT-2019-00025 - Business Information Change Standalone US#1
| Created by	: Asma'a Taijoon
| Created at	: 01/04/2019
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
var parentCapId = cap.getParentCapID();

/*------------------------------------------------------------------------------------------------------/
 | Start ACA_ONLOAD_BUSINESS_INFORMATION_CHANGE
 /-----------------------------------------------------------------------------------------------------*/
try {

	var tmpParentCapID = null;
	if (typeof parentCapId == "undefined" || parentCapId == null || parentCapId == "") {
		tmpParentCapID = aa.env.getValue("ParentCapID");
	} else {
		tmpParentCapID = parentCapId;
	}

	if (tmpParentCapID) {
		//get parent Contact Org Name
		var parentLicHolder = getContactByType("License Holder", tmpParentCapID);
		var orgName = null;
		var tradeName = null;
		//var fein = null;

		if (parentLicHolder) {
			tradeName = parentLicHolder.getTradeName();
			orgName = parentLicHolder.getBusinessName();
			//fein = parentLicHolder.getFein();
		}

		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;

		//US #1
		if (orgName != null) {
			//set in ASI of current record:
			editAppSpecific4ACA("ORGANIZATION NAME MODIFICATION.Current Organization Name", orgName);
		}//orgName

		//US #5
		if (tradeName != null) {
			//set in ASI of current record:
			editAppSpecific4ACA("ORGANIZATION NAME MODIFICATION.Current DBA Trade Name", tradeName);
		}//orgName

		//		//US #9
		//		if (fein != null) {
		//			//set in ASI of current record:
		//			fein = fein.replace("-", "");
		//			editAppSpecific4ACA("FEIN MODIFICATION.Current FEIN", fein);
		//		}//orgName

		useAppSpecificGroupName = olduseAppSpecificGroupName;
	}//tmpParentCapID
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_ONLOAD_BUSINESS_INFORMATION_CHANGE
 /-----------------------------------------------------------------------------------------------------*/