/*---------------------------------------------------------------------------------------------------------/
| Program		         : PHRM_MPICC_M_PIC_CHANGE.js
| Event                  : Expression script
| SMS                    : PRJAUT-2018-00943 - Pharmacist In Charge - Manufacturer US#4
| Created by             : Asma'a Taijoon
| Created at	         : 01/15/2019
/----------------------------------------------------------------------------------------------------------*/
var useCustomScriptFile = true;
var msg = "";

// get the EMSE biz object
aa = expression.getScriptRoot();
var SCRIPT_VERSION = "3.2.2";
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
function getCapID() {
	var capID1 = expression.getValue("$$capID1$$").value;
	var capID2 = expression.getValue("$$capID2$$").value;
	var capID3 = expression.getValue("$$capID3$$").value;
	return aa.cap.getCapID(capID1, capID2, capID3).getOutput();
}

eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", null, useCustomScriptFile));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS", null, useCustomScriptFile));
eval(getScriptText("INCLUDES_CUSTOM"));

var servProvCode = expression.getValue("$$servProvCode$$").value;
var changeAction = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::PIC Change Action");
var newPharLicLoc = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::New Pharmacist License Location");
var newPharLic = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::New Pharmacist License");
var newPharState = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::New Pharmacist State of Licensure");
var newPharName = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::New Pharmacist Name");
var newPharStartD = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::New Pharmacist Start Date");
var currPharEndD = expression.getValue("ASI::PIC CHANGE INFORMATION MANU::Current Pharmacist End Date");
var form = expression.getValue("ASI::FORM");
var parentCapId = getParentByCapId(getCapID());

var totalRowCount = expression.getTotalRowCount();

if (changeAction.value == null || changeAction.value.equals(String(""))) {
	//Default to Replace
	changeAction.value = "Replace"
	expression.setReturn(changeAction);
}

if (changeAction.value != null && changeAction.value.equals(String("Remove Only"))) {

	newPharLic.hidden = true;
	newPharLic.value = "";
	expression.setReturn(newPharLic);

	newPharState.hidden = true;
	newPharState.value = "";
	expression.setReturn(newPharState);

	newPharName.hidden = true;
	newPharName.value = "";
	expression.setReturn(newPharName);

	newPharStartD.hidden = true;
	newPharStartD.value = "";
	expression.setReturn(newPharStartD);

	newPharLicLoc.hidden = true;
	newPharLicLoc.value = "";
	expression.setReturn(newPharLicLoc);

	var tableName = "PIC HISTORY MANUFACTURER";
	var asitArray = loadASITable(tableName, parentCapId);

	if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
		var activePic = true;
		for (i in asitArray) {
			var endDate = asitArray[i]["End Date"].fieldValue;
			if (endDate == null || endDate == "") {
				activePic = true;
				break;
			} else {
				activePic = false;
			}
		}
		if (activePic == true) {
			currPharEndD.required = true;
			expression.setReturn(currPharEndD);
		} else {
			currPharEndD.readOnly = true;
			expression.setReturn(currPharEndD);

			form.blockSubmit = true;
			form.message = "This Manufacturer does not have a PIC identified. Change Manufacturer PIC Action to “Replace” to identify a new PIC. ";
			expression.setReturn(form);
		}
	}
} else if (changeAction.value != null && changeAction.value.equals(String("Replace"))) {
	newPharLic.hidden = false;
	newPharLic.required = true;
	expression.setReturn(newPharLic);

	newPharName.hidden = false;
	newPharName.required = true;
	expression.setReturn(newPharName);

	newPharStartD.hidden = false;
	newPharStartD.required = true;
	expression.setReturn(newPharStartD);

	newPharState.hidden = false;
	newPharState.required = true;
	expression.setReturn(newPharState);

	newPharLicLoc.hidden = false
	newPharLicLoc.required = true
	expression.setReturn(newPharLicLoc);

	if (newPharLicLoc.value != null && newPharLicLoc.value.equals(String("Michigan Licensed Pharmacist"))) {
		newPharState.value = "Michigan";
		newPharState.readOnly = true;
		expression.setReturn(newPharState);

		newPharName.readOnly = true;
		expression.setReturn(newPharName);

		var Notfound = false;

		if (newPharLic != null && newPharLic.value != null && newPharLic.value != "") {
			var newPharLicCapId = aa.cap.getCapID(newPharLic.value);
			if (!newPharLicCapId.getSuccess()) {
				Notfound = true;
			} else {
				newPharLicCapId = newPharLicCapId.getOutput();
			}

			if (Notfound != true) {
				var newPharLicCap = aa.cap.getCap(newPharLicCapId);
				if (!newPharLicCap.getSuccess()) {
					Notfound = true;
				} else {
					newPharLicCap = newPharLicCap.getOutput();
				}

				var licSatatus = newPharLicCap.getCapModel().getCapStatus();

				if (appMatch("Licenses/Pharmacy/Pharmacist/License", newPharLicCapId) && licSatatus == "Active") {
					//Get License Holder email
					var recordContact = getContactByType("License Holder", newPharLicCapId);

					if (!recordContact || recordContact.getContactName() == null || recordContact.getContactName() == "") {
						form.blockSubmit = true;
						form.message = "**WARN no applicant or applicant name empty. ";
						expression.setReturn(form);
					} else {
						newPharName.value = recordContact.getContactName();
						expression.setReturn(newPharName);
					}
				} else {
					Notfound = true;
				}
			}
			if (Notfound == true) {
				form.blockSubmit = true;
				form.message = "the Pharmacist License number supplied is not an active License. ";
				expression.setReturn(form);

			}
		}
	}

	else if (newPharLicLoc.value != null && newPharLicLoc.value.equals(String("Non-Michigan Licensed Pharmacist"))) {
		newPharName.hidden = false;
		newPharName.readOnly = false;
		expression.setReturn(newPharName);

		newPharState.hidden = false;
		newPharState.readOnly = false;
		expression.setReturn(newPharState);
	}


	var tableName = "PIC HISTORY MANUFACTURER";
	var asitArray = loadASITable(tableName, parentCapId);

	if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
		var activePic = true;
		for (i in asitArray) {
			var endDate = asitArray[i]["End Date"].fieldValue;
			if (endDate == null || endDate == "") {
				activePic = true;
				break;
			} else {
				activePic = false;
			}
		}
		if (activePic == true) {
			currPharEndD.required = true;
			expression.setReturn(currPharEndD);
		} else {
			currPharEndD.readOnly = true;
			expression.setReturn(currPharEndD);
		}
	}
}
