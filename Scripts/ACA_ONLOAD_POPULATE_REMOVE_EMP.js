/*------------------------------------------------------------------------------------------------------/
| Program : ACA_ONLOAD_POPULATE_REMOVE_EMP.js
| Event   : ACA Page Flow (onLoad)
|
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|			CUSTOM SCRIPT - Yazan Barghouth 11/28/2019
|
| Client  : MILARA
| Task	  : PRJAUT-2019-00312
|
| Notes   :Record Types: 
|			Licenses/Real Estate/Modifications/Remove Employee
|
|		Populate Custom Table 'EMPLOYEE REMOVAL' with information from Parent license:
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
var capId = null;

try {
	var EMPLOYEEREMOVAL = getASITable4ACA("EMPLOYEE REMOVAL");
	var populateEmpTable = (!EMPLOYEEREMOVAL || EMPLOYEEREMOVAL.length == 0);
	if (populateEmpTable) {
		var tblGrpModel = cap.getAppSpecificTableGroupModel();
		//get ASIT from parent:
		var parentCurrEmp = loadASITable("RE CURRENT EMPLOYEES", parentId);

		//populate EMPLOYEE REMOVAL ASIT
		var empRemovalAsitRows = [];
		for ( var rr in parentCurrEmp) {
			var currParentRow = parentCurrEmp[rr];

			var newRow = [];
			newRow["License Number"] = new asiTableValObj("License Number", currParentRow["License Number"].fieldValue, "N");
			newRow["Employee Name"] = new asiTableValObj("Employee Name", currParentRow["Employee Name"].fieldValue, "N");
			newRow["Keep Remove"] = new asiTableValObj("Keep Remove", "Keep", "N");
			empRemovalAsitRows.push(newRow);
		}
		addASITable4ACAPageFlow(tblGrpModel, "EMPLOYEE REMOVAL", empRemovalAsitRows);
	}
} catch (ex) {
	logDebug("**WARN in ACA_ONLOAD_POPULATE_REMOVE_EMP: " + ex);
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
