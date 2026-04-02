/*------------------------------------------------------------------------------------------------------/
| Program : ACA_BEFORE_REQUIRE_PHYSICAL_ADDRESS.js
| Event   : ACA_BEFORE_REQUIRE_PHYSICAL_ADDRESS
| Task:   : PRJAUT-2019-00291
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|
| Author  : Yazan Barghouth
| Date : 10/15/2019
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

try {
	var contactsGroup = cap.getContactsGroup();
	var hasMailing = false;
	var hasPhysical = false;
	var isPhysicalInMI = false;

	if (contactsGroup != null || contactsGroup.size() > 0) {
		for (var cc = 0; cc < contactsGroup.size(); cc++) {
			var contact = contactsGroup.get(cc);

			//Yazan: Check for any type (if Applicant only, activate below lines)
			//if (contact.getContactType() != "Applicant") {
			//continue;
			//}

			var thisPpl = contact.getPeople();
			var pmcal = thisPpl.getContactAddressList();
			if (pmcal) {
				pmcal = pmcal.toArray();
				for ( var pp in pmcal) {
					if (pmcal[pp].addressType == "Mailing") {
						hasMailing = true;
					} else if (pmcal[pp].addressType == "Physical") {
						hasPhysical = true;

						//Check if Phyical Addr is in MI
						var physicalState = ""+pmcal[pp].getState();
						if (["MI", "MICHIGAN"].indexOf(physicalState.toUpperCase()) >= 0) {
							isPhysicalInMI = true;
						}

					}
				}//for all addresses
			}//pmcal

			if (hasMailing && hasPhysical && isPhysicalInMI) {
				break;
			}

		}//for all contacts
	}//if contacts

	if (!hasMailing || !hasPhysical) {
		cancel = true;
		showMessage = true;
		comment("Below addresses are missing for the Applicant contact:");
		if (!hasMailing) {
			comment("- Mailing");
		}
		if (!hasPhysical) {
			comment("- Physical");
		}
	}
	else if (!isPhysicalInMI) {
		cancel = true;
		showMessage = true;
		comment("The physical address must be a Michigan address");
	}

} catch (err) {
	logDebug("**WARN error in pageflow script ACA_BEFORE_REQUIRE_PHYSICAL_ADDRESS : " + err);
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
