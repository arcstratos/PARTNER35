/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_PIC_CHANGE_INFORMATION_WHOLESALE_DISTRIBUTOR.js
| Event			: Event script
| SMS			: PRJAUT-2018-00945 - Pharmacist In Charge - Wholesale US#4 + PHRM_WPICC_M_PIC_CHANGE
| Created by	: Asma'a Taijoon
| Created at	: 15/01/2019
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
 | Start ACA_PIC_CHANGE_INFORMATION_WHOLESALE_DISTRIBUTOR
 /-----------------------------------------------------------------------------------------------------*/
try {
	var parentCapId = getParentByCapId(capId);

	if (parentCapId != null && parentCapId != "") {

		var tableName = "PIC HISTORY WDIST";
		var asitArray = loadASITable(tableName, parentCapId);

		if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
			var activePIC = null;
			var endDateActiveFlag = false;
			for (i in asitArray) {
				var endDate = asitArray[i]["End Date"].fieldValue;

				if (endDate == null || endDate == "") {
					endDateActiveFlag = true;
					var olduseAppSpecificGroupName = useAppSpecificGroupName;
					useAppSpecificGroupName = true;
					editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person License", asitArray[i]["Pharmacist License Number"].fieldValue);
					editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person Name", asitArray[i]["Name"].fieldValue);
					editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person Start Date", asitArray[i]["Start Date"].fieldValue);
					editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person State of Licensure", asitArray[i]["State of Licensure"].fieldValue);
					useAppSpecificGroupName = olduseAppSpecificGroupName;
					break;
				}
			}
			if (!endDateActiveFlag) {
				var asitArraySrotedDESC = asitArray.sort(function(a, b) {
					var dateA = convertDate(a["End Date"].fieldValue);
					var dateB = convertDate(b["End Date"].fieldValue);
					if (dateA.getTime() > dateB.getTime())
						return -1;
					if (dateA.getTime() < dateB.getTime())
						return 1;

					return 0;
				});

				var activePIC = asitArraySrotedDESC[0];

				var olduseAppSpecificGroupName = useAppSpecificGroupName;
				useAppSpecificGroupName = true;
				editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person License", activePIC["Pharmacist License Number"].fieldValue);
				editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person Name", activePIC["Name"].fieldValue);
				editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person Start Date", activePIC["Start Date"].fieldValue);
				editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person State of Licensure", activePIC["State of Licensure"].fieldValue);
				editAppSpecific4ACA("PIC CHANGE INFORMATION WDIST.Current Compliance Person End Date", activePIC["End Date"].fieldValue);
				useAppSpecificGroupName = olduseAppSpecificGroupName;
			}
		}
	}
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_PIC_CHANGE_INFORMATION_WHOLESALE_DISTRIBUTOR
 /-----------------------------------------------------------------------------------------------------*/