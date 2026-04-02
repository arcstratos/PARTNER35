/*---------------------------------------------------------------------------------------------------------/
| Program		         : PA_PA_R_EDIT_ASI.js
| Event                  : Expression script
| SMS                    : PRJAUT-2018-01268 - PA Renewal Active License Verification
| Created by             : Asma'a Taijoon
| Created at	         : 02/12/2018
/----------------------------------------------------------------------------------------------------------*/
var useCustomScriptFile = true;
var msg = "";

// get the EMSE biz object
aa = expression.getScriptRoot();
var SCRIPT_VERSION = "3.2.2";
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS"));
eval(getScriptText("INCLUDES_CUSTOM", null, useCustomScriptFile));

function getScriptText(vScriptName, servProvCode, useProductScripts) {
	if (!servProvCode)
		servProvCode = aa.getServiceProviderCode();
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		if (useProductScripts) {
			var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
		} else {
			var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(), vScriptName, "ADMIN");
		}
		return emseScript.getScriptText() + "";
	} catch (err) {
		return "";
	}
}
var stackHolderSer = expression.getValue("ASI::SHAREHOLDER OR MEMBER::Are You A Shareholder In A Professional Service");
var licNumber = expression.getValue("ASI::SHAREHOLDER OR MEMBER::License Number");
var nameLic = expression.getValue("ASI::SHAREHOLDER OR MEMBER::Name of Licensee");
var asiForm = expression.getValue("ASI::FORM");
var invLicErrMsg = "The license number entered is not valid.  A valid license number of the actively licensed Medical Doctor, Osteopathic Physician, or Podiatrist who is a party to a practice agreement with you must be entered before you can proceed.";

if (licNumber.value != null && licNumber.value != "") {
	var userLicenseCapId = aa.cap.getCapID(licNumber.value);

	if (!userLicenseCapId.getSuccess()) {
		nameLic.value = "";
		expression.setReturn(nameLic);

		asiForm.blockSubmit = true;
		asiForm.message = invLicErrMsg;
		expression.setReturn(asiForm);
	} else {
		var inputLicCapId = userLicenseCapId.getOutput();

		if (!isEmptyOrNull(inputLicCapId)) {
			//check input license record type
			if (appMatch("Licenses/Medicine/Medical Doctor/License", inputLicCapId)
					|| appMatch("Licenses/Osteopathic Medicine Surgery/Osteopathic Physician/License", inputLicCapId)
					|| appMatch("Licenses/Podiatric Medicine Surgery/Podiatrist/License", inputLicCapId)) {
				//check license status
				if (isTaskActiveWithStatus("License Status", "Active", inputLicCapId) || isTaskActiveWithStatus("License Status", "Active - In Late Renewal", inputLicCapId)
						|| isTaskActiveWithStatus("License Status", "Active - Court Stay", inputLicCapId)) {

					var licHolder = getContactByType("License Holder", inputLicCapId);
					if (!isEmptyOrNull(licHolder)) {
						var contactFirstName = licHolder.getFirstName();
						var contactLastName = licHolder.getLastName();
						var contactMiddleName = licHolder.getMiddleName();

						//edit license name with contact full name
						nameLic.readOnly = false;
						nameLic.value = (isEmptyOrNull(contactFirstName) ? " " : contactFirstName + " ") + (isEmptyOrNull(contactMiddleName) ? " " : contactMiddleName + " ")
								+ (isEmptyOrNull(contactLastName) ? " " : contactLastName + " ");
						expression.setReturn(nameLic);
					}
				} else {
					nameLic.value = "";
					expression.setReturn(nameLic);

					asiForm.blockSubmit = true;
					asiForm.message = invLicErrMsg;
					expression.setReturn(asiForm);
				}

			} else {
				licNumber.message = "";
				expression.setReturn(licNumber);
				nameLic.value = "";
				expression.setReturn(nameLic);

				asiForm.blockSubmit = true;
				asiForm.message = invLicErrMsg;
				expression.setReturn(asiForm);
			}

		}
	}
}//Lic Nbr not empty

/**
 * This function check if value id empty or null
 * 
 * @param value
 */
function isEmptyOrNull(value) {
	return value == null || value === undefined || String(value) == "";
}
/**
 * This function check if task and status is active in record
 * @param wfstr
 * @param wfstat
 * @param licCapId
 * @returns {Boolean}
 */
function isTaskActiveWithStatus(wfstr, wfstat, itemCap) {
	var workflowResult = aa.workflow.getTasks(itemCap);
	if (workflowResult.getSuccess())
		var wfObj = workflowResult.getOutput();
	else {
		asiForm.blockSubmit = true;
		asiForm.message = "**ERROR: Failed to get workflow object: " + workflowResult.getErrorMessage();
		expression.setReturn(asiForm);
		return false;
	}

	var fTask;
	var wftask;
	var wfStatus;

	for (i in wfObj) {
		fTask = wfObj[i];
		wftask = fTask.getTaskDescription();
		wfStatus = fTask.getDisposition();
		if (wfstr == wftask && wfstat == wfStatus) {
			return true
		} else {
			return false;
		}
	}
}
