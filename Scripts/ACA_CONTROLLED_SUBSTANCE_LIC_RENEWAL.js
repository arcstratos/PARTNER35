/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_CONTROLLED_SUBSTANCE_LIC_RENEWAL.js
| Event			:
| SMS			: PRJAUT-2018-00889 - Controlled Substance - Automated Devices US#4
| Usage			:
| Notes			:
| Created by	: AALTARAZI
| Created at	: 24/01/2019 10:41:01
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
	eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS", SA));
	eval(getScriptText(SAScript, SA));
} else {
	eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS"));
}

eval(getMasterScriptText("INCLUDES_CUSTOM"));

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

function getMasterScriptText(vScriptName) {
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
		return emseScript.getScriptText() + "";
	}
	catch (err) {
		return "";
	}
}

var cap = aa.env.getValue("CapModel");
var capId = cap.getCapID();
var servProvCode = capId.getServiceProviderCode() // Service Provider Code
var publicUser = false;
var currentUserID = aa.env.getValue("CurrentUserID");
if (currentUserID.indexOf("PUBLICUSER") == 0) {
	currentUserID = "ADMIN";
	publicUser = true
} // ignore public users
var capIDString = capId.getCustomID(); // alternate cap id string
var systemUserObj = aa.person.getUser(currentUserID).getOutput(); // Current User Object
var appTypeResult = cap.getCapType();
var appTypeString = appTypeResult.toString(); // Convert application type to string ("Building/A/B/C")
var appTypeArray = appTypeString.split("/"); // Array of application type string
var currentUserGroup;
var currentUserGroupObj = aa.userright.getUserRight(appTypeArray[0], currentUserID).getOutput()
if (currentUserGroupObj)
	currentUserGroup = currentUserGroupObj.getGroupName();
var capName = cap.getSpecialText();
var capStatus = cap.getCapStatus();
var parentCapId = cap.getParentCapID();
try {
	if (typeof parentCapId == "undefined" || parentCapId == null || parentCapId == "") {
		logDebug('**INFO cap.getParentCapID() was null, using getParentCapIDForReview()')
		parentCapId = getParentCapIDForReview(capId)
	}
}
catch(e) {
	logDebug("parentCapId is null")
}

var statusArray = aa.bizDomain.getBizDomain("RENEWABLE_STATUS_CS_LIC").getOutput().toArray();
/*------------------------------------------------------------------------------------------------------/
| START MAIN
/------------------------------------------------------------------------------------------------------*/

if (parentCapId != null) {
	try {
		parentCapId = refreshCapIdObj(parentCapId)
		var CSLISTRENEW = getASITable4ACA("CS LIST RENEW")
		var DCLISTRENEW = getASITable4ACA("DC LIST RENEW")
		var DTPPLISTRENEW = getASITable4ACA("DTPP LIST RENEW")
		var DEVICELOCATIONLISTRENEW = getASITable4ACA("DEVICE LOCATION LIST RENEW")

		var populateCS = (!CSLISTRENEW || CSLISTRENEW.length == 0)
		var populateDC = (!DCLISTRENEW || DCLISTRENEW.length == 0)
		var populateDTPP = (!DTPPLISTRENEW || DTPPLISTRENEW.length == 0)
		var populateCSAD = (!DEVICELOCATIONLISTRENEW || DEVICELOCATIONLISTRENEW.length == 0)

		outParent = (typeof parentCapId.getCustomID == "function") ? parentCapId.getCustomID() : parentCapId
		outMessage = []
		outMessage.push("cap = " + capIDString + ", Parent License = " + outParent)
		outMessage.push("Populate CSLISTRENEW = " + populateCS )
		outMessage.push("Populate DCLISTRENEW = " + populateDC)
		outMessage.push("Populate DTPPLISTRENEW = "  + populateDTPP)
		outMessage.push("Populate DEVICELOCATIONLISTRENEW = " + populateCSAD)

		logDebug(outMessage.join("\n"))

		///// Controlled Substance / Drug
		var csAndDrugJSON = getScriptText("CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED")
		var csAndDrugAllowedLicenses = (csAndDrugJSON == "") ? {} : JSON.parse(csAndDrugJSON)
		var thisLicenseType = appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/" + "License"

		///// Controlled Substance
		try {
			if (populateCS && csAndDrugAllowedLicenses.LICENSES_ALLOWED_CONTROLLED_SUBSTANCE.indexOf(thisLicenseType) >= 0) {
				var parentTable = "CS LIST LIC"
				var renewalTable = "CS LIST RENEW"
				var parentTableData = loadASITable(parentTable, parentCapId) || []
				var renewalTableData = new Array();
				for (row in parentTableData) {
					for (var int = 0; int < statusArray.length; int++) {
						if (parentTableData[row]["CS Status"].fieldValue + "" == statusArray[int].getBizdomainValue() + "") {
							var newRow = new Array();
							newRow["Address Line 1"] = new asiTableValObj("Address Line 1", parentTableData[row]["Address Line 1"].fieldValue, "N");
							newRow["Address Line 2"] = new asiTableValObj("Address Line 2", parentTableData[row]["Address Line 2"].fieldValue, "N");
							newRow["Address Line 3"] = new asiTableValObj("Address Line 3", parentTableData[row]["Address Line 3"].fieldValue, "N");
							newRow["City"] = new asiTableValObj("City", parentTableData[row]["City"].fieldValue, "N");
							newRow["State or Province"] = new asiTableValObj("State or Province", parentTableData[row]["State or Province"].fieldValue, "N");
							newRow["ZIP or Postal Code"] = new asiTableValObj("ZIP or Postal Code", parentTableData[row]["ZIP or Postal Code"].fieldValue, "N");
							newRow["Renew CS"] = new asiTableValObj("Renew CS", "CHECKED", "N");
							newRow["CS License Number"] = new asiTableValObj("CS License Number", parentTableData[row]["CS Record Number"].fieldValue, "N");
							renewalTableData.push(newRow);
						}
					}
				}
				if (renewalTableData.length > 0) {
					addASITable4ACAPageFlow(cap.getAppSpecificTableGroupModel(), renewalTable, renewalTableData);
					logDebug("Setting Renewal Table " + renewalTable + " with num rows " + renewalTableData.length);
				}
			}
			else {
				logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Controlled Substance License")
			}
		}
		catch(err) {
			logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
		}


		///// Drug Control
		try {
			if (populateDC && csAndDrugAllowedLicenses.LICENSES_ALLOWED_DRUG_CONTROL.indexOf(thisLicenseType) >= 0) {
				var parentTable = "DC LIST LIC"
				var renewalTable = "DC LIST RENEW"
				var parentTableData = loadASITable(parentTable, parentCapId) || []
				var renewalTableData = new Array();
				for (row in parentTableData) {
					for (var int = 0; int < statusArray.length; int++) {
						if (parentTableData[row]["DC Status"].fieldValue + "" == statusArray[int].getBizdomainValue() + "") {
							var newRow = new Array();
							newRow["Address Line 1"] = new asiTableValObj("Address Line 1", parentTableData[row]["Address Line 1"].fieldValue, "N");
							newRow["Address Line 2"] = new asiTableValObj("Address Line 2", parentTableData[row]["Address Line 2"].fieldValue, "N");
							newRow["Address Line 3"] = new asiTableValObj("Address Line 3", parentTableData[row]["Address Line 3"].fieldValue, "N");
							newRow["City"] = new asiTableValObj("City", parentTableData[row]["City"].fieldValue, "N");
							newRow["State"] = new asiTableValObj("State", parentTableData[row]["State"].fieldValue, "N");
							newRow["ZIP Code"] = new asiTableValObj("ZIP Code", parentTableData[row]["ZIP Code"].fieldValue, "N");
							newRow["Renew DC"] = new asiTableValObj("Renew DC", "CHECKED", "N");
							newRow["DC License Number"] = new asiTableValObj("DC License Number", parentTableData[row]["DC Record Number"].fieldValue, "N");
							renewalTableData.push(newRow);
						}
					}
				}
				if (renewalTableData.length > 0) {
					addASITable4ACAPageFlow(cap.getAppSpecificTableGroupModel(), renewalTable, renewalTableData);
					logDebug("Setting Renewal Table " + renewalTable + " with num rows " + renewalTableData.length);
				}
			}
			else {
				logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Drug Control License")
			}
		}
		catch(err) {
			logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
		}


		///// Drug Treatment
		try {
			if (populateDTPP && csAndDrugAllowedLicenses.LICENSES_ALLOWED_DRUG_TREATMENT.indexOf(thisLicenseType) >= 0) {
				var parentTable = "DTPP LIST LIC"
				var renewalTable = "DTPP LIST RENEW"
				var parentTableData = loadASITable(parentTable, parentCapId) || []
				var renewalTableData = new Array();
				for (row in parentTableData) {
					for (var int = 0; int < statusArray.length; int++) {
						if (parentTableData[row]["DTPP Status"].fieldValue + "" == statusArray[int].getBizdomainValue() + "") {
							var newRow = new Array();
							newRow["Address Line 1"] = new asiTableValObj("Address Line 1", parentTableData[row]["Address Line 1"].fieldValue, "N");
							newRow["Address Line 2"] = new asiTableValObj("Address Line 2", parentTableData[row]["Address Line 2"].fieldValue, "N");
							newRow["Address Line 3"] = new asiTableValObj("Address Line 3", parentTableData[row]["Address Line 3"].fieldValue, "N");
							newRow["City"] = new asiTableValObj("City", parentTableData[row]["City"].fieldValue, "N");
							newRow["State"] = new asiTableValObj("State", parentTableData[row]["State"].fieldValue, "N");
							newRow["ZIP Code"] = new asiTableValObj("ZIP Code", parentTableData[row]["ZIP Code"].fieldValue, "N");
							newRow["Renew DTPP"] = new asiTableValObj("Renew DTPP", "CHECKED", "N");
							newRow["DTPP License Number"] = new asiTableValObj("DTPP License Number", parentTableData[row]["DTPP Record Number"].fieldValue, "N");
							newRow["Drug Treatment Program Name"] = new asiTableValObj("Drug Treatment Program Name", parentTableData[row]["Drug Treatment Program Name"].fieldValue, "N");
							renewalTableData.push(newRow);
						}
					}
				}
				if (renewalTableData.length > 0) {
					addASITable4ACAPageFlow(cap.getAppSpecificTableGroupModel(), renewalTable, renewalTableData);
					logDebug("Setting Renewal Table " + renewalTable + " with num rows " + renewalTableData.length);
				}
			}
			else {
				logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Drug Treatment License")
			}
		}
		catch(err) {
			logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
		}


		///// Automated Devices
		try {
			if (populateCSAD && csAndDrugAllowedLicenses.LICENSES_ALLOWED_AUTOMATED_DEVICE.indexOf(thisLicenseType) >= 0) {
				var parentTable = "DEVICE LOCATION LIST LIC"
				var renewalTable = "DEVICE LOCATION LIST RENEW"
				var parentTableData = loadASITable(parentTable, parentCapId) || []
				var renewalTableData = new Array();
				for (row in parentTableData) {
					for (var int = 0; int < statusArray.length; int++) {
						if (parentTableData[row]["CS AD Status"].fieldValue + "" == statusArray[int].getBizdomainValue() + "") {
							var newRow = new Array();
							newRow["Name of Facility"] = new asiTableValObj("Name of Facility", parentTableData[row]["Name of Facility"].fieldValue, "N");
							newRow["Address Line 1"] = new asiTableValObj("Address Line 1", parentTableData[row]["Address Line 1"].fieldValue, "N");
							newRow["Address Line 2"] = new asiTableValObj("Address Line 2", parentTableData[row]["Address Line 2"].fieldValue, "N");
							newRow["Address Line 3"] = new asiTableValObj("Address Line 3", parentTableData[row]["Address Line 3"].fieldValue, "N");
							newRow["City State Zip"] = new asiTableValObj("City State Zip", parentTableData[row]["City State Zip"].fieldValue, "N");
							newRow["Facility Telephone Number"] = new asiTableValObj("Facility Telephone Number", parentTableData[row]["Facility Telephone Number"].fieldValue, "N");
							newRow["Location Description"] = new asiTableValObj("Location Description", parentTableData[row]["Location Description"].fieldValue, "N");
							newRow["Identification Number of Automated Device"] = new asiTableValObj("Identification Number of Automated Device", parentTableData[row]["Identification Number of Automated Device"].fieldValue, "N");
							newRow["Facility License Number"] = new asiTableValObj("Facility License Number", parentTableData[row]["Facility License Number"].fieldValue, "N");
							newRow["Renew CS AD"] = new asiTableValObj("Renew CS AD", "CHECKED", "N");
							newRow["CS AD License Number"] = new asiTableValObj("CS AD License Number", parentTableData[row]["CS AD Record Number"].fieldValue, "N");
							renewalTableData.push(newRow);
						}
					}
				}
				if (renewalTableData.length > 0) {
					addASITable4ACAPageFlow(cap.getAppSpecificTableGroupModel(), renewalTable, renewalTableData);
					logDebug("Setting Renewal Table " + renewalTable + " with num rows " + renewalTableData.length);
				}
			}
			else {
				logDebug("**INFO " + thisLicenseType + " is not allowed to apply for an Automated Device License")
			}
		}
		catch(err) {
			logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
		}
	}
	catch(errr) {
		//aa.sendMail("noreply@accela.com", "TO@emailaddress.com", "", "ACA Results", errr.message + "<BR>" + errr.stack);
		logDebug("Error in ACA_CONTROLLED_SUBSTANCE_LIC_RENEWAL: " + errr.message + "\n" + errr.stack)
	}
}
else {
	logDebug("**WARN: parentCapId = null")
}

/*------------------------------------------------------------------------------------------------------/
| END MAIN
/------------------------------------------------------------------------------------------------------*/

/*------------------------------------------------------------------------------------------------------/
| EXTERNAL FUNCTIONS
/------------------------------------------------------------------------------------------------------*/

/*------------------------------------------------------------------------------------------------------/
| END EXTERNAL FUNCTIONS
/------------------------------------------------------------------------------------------------------*/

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



function getASITable4ACA(tableName) {
	var gm = null;
	if (String(cap.getClass()).indexOf("CapScriptModel") != -1) {
		gm = cap.getCapModel().getAppSpecificTableGroupModel();
	} else {
		gm = cap.getAppSpecificTableGroupModel();
	}
	if (gm == null) {
		return false;
	}
	var ta = gm.getTablesMap();
	var tai = ta.values().iterator();
	while (tai.hasNext()) {
		var tsm = tai.next();
		if (tsm.rowIndex.isEmpty())
			continue;

		var asitRow = new Array;
		var asitTables = new Array;
		var tn = tsm.getTableName();
		if (tn != tableName) {
			continue;
		}

		var tsmfldi = tsm.getTableField().iterator();
		var tsmcoli = tsm.getColumns().iterator();
		while (tsmfldi.hasNext()) {

			var tcol = tsmcoli.next();
			var tval = tsmfldi.next();

			asitRow[tcol.getColumnName()] = tval;

			if (!tsmcoli.hasNext()) {
				tsmcoli = tsm.getColumns().iterator();
				asitTables.push(asitRow);
				asitRow = new Array;
			}
		}
		return asitTables;
	}
	return false;
}


function getParentCapIDForReview(capid) {
 if (capid == null || aa.util.instanceOfString(capid)) {
  return null;
 }
 //1. Get parent license for review
 var result = aa.cap.getProjectByChildCapID(capid, "Renewal", null);
    if(result.getSuccess())
 {
  projectScriptModels = result.getOutput();
  if (projectScriptModels == null || projectScriptModels.length == 0)
  {
   logDebug("ERROR: Failed to get parent CAP with CAPID(" + capid + ") for review");
   return null;
  }
  //2. return parent CAPID.
  projectScriptModel = projectScriptModels[0];
  return projectScriptModel.getProjectID();
 }
    else
    {
      logDebug("ERROR: Failed to get parent CAP by child CAP(" + capid + ") for review: " + result.getErrorMessage());
      return null;
    }
}
