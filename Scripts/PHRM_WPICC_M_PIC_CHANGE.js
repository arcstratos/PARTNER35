/*---------------------------------------------------------------------------------------------------------/
| Program		         : PHRM_WPICC_M_PIC_CHANGE.js
| Event                  : Expression script
| SMS                    : PRJAUT-2018-00945 - Pharmacist In Charge - Wholesale US#4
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
var changeAction = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::Compliance Person Change Action");
var designatedPerson = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::New Designated Compliance Person");
var newPersonState = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::New Compliance Person State of Licensure");
var newPersonLic = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::New Compliance Person License");
var newPersonName = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::New Compliance Person Name");
var newPersonStartD = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::New Compliance Person Start Date");
var currPersonEndD = expression.getValue("ASI::PIC CHANGE INFORMATION WDIST::Current Compliance Person End Date");
var form = expression.getValue("ASI::FORM");
var parentCapId = getParentByCapId(getCapID());

try {

	var totalRowCount = expression.getTotalRowCount();

	if (changeAction.value == null || changeAction.value.equals(String(""))) {
		//Default to Replace
		changeAction.value = "Replace"
		expression.setReturn(changeAction);
	}

	if (changeAction.value != null && changeAction.value.equals(String("Remove Only"))) {

		designatedPerson.hidden = true;
		expression.setReturn(designatedPerson);

		newPersonState.hidden = true;
		expression.setReturn(newPersonState);

		newPersonLic.hidden = true;
		expression.setReturn(newPersonLic);

		newPersonName.hidden = true;
		expression.setReturn(newPersonName);

		newPersonStartD.hidden = true;
		expression.setReturn(newPersonStartD);

		var tableName = "PIC HISTORY WDIST";
		var asitArray = loadASITable(tableName, parentCapId);

		if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
			var activePic = false;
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
				currPersonEndD.required = true;
				expression.setReturn(currPersonEndD);
			} else {
				currPersonEndD.readOnly = true;
				expression.setReturn(currPersonEndD);

				form.blockSubmit = true;
				form.message = "This Wholesale Distributor does not have a Compliance Person identified.Change Wholesale Distributor Compliance Person Action to “Replace” to identify a new Compliance Person.";
				expression.setReturn(form);
			}
		}

	} else if (changeAction.value != null && changeAction.value.equals(String("Replace"))) {
		designatedPerson.hidden = false;
		designatedPerson.required = true;
		expression.setReturn(designatedPerson);

		newPersonState.hidden = false;
		newPersonState.required = true;
		expression.setReturn(newPersonState);

		newPersonLic.hidden = false;
		newPersonLic.required = true;
		expression.setReturn(newPersonLic);

		newPersonName.hidden = false;
		newPersonName.required = true;
		newPersonName.readOnly = false;
		expression.setReturn(newPersonName);

		newPersonStartD.hidden = false;
		newPersonStartD.required = true;
		expression.setReturn(newPersonStartD);

		if (designatedPerson.value != null && designatedPerson.value.equals(String("Michigan Licensed Pharmacist"))) {
			newPersonState.value = String("Michigan");
			newPersonState.readOnly = true;
			expression.setReturn(newPersonState);

			newPersonName.value = ""
			newPersonName.readOnly = true;
			expression.setReturn(newPersonName);
			var Notfound = false;
			if (newPersonLic != null && newPersonLic.value != null && newPersonLic.value != "") {
				var newPersonLicCapId = aa.cap.getCapID(newPersonLic.value);
				if (!newPersonLicCapId.getSuccess()) {
					Notfound = true;
				} else {
					newPersonLicCapId = newPersonLicCapId.getOutput();
				}

				if (Notfound != true) {
					var newPharLicCap = aa.cap.getCap(newPersonLicCapId);
					if (!newPharLicCap.getSuccess()) {
						Notfound = true;
					} else {
						newPharLicCap = newPharLicCap.getOutput();
					}

					var licSatatus = newPharLicCap.getCapModel().getCapStatus();

					if (appMatch("Licenses/Pharmacy/Pharmacist/License", newPersonLicCapId) && licSatatus == "Active") {
						//Get License Holder email
						var recordContact = getContactByType("License Holder", newPersonLicCapId);
						if (!recordContact || recordContact.getContactName() == null || recordContact.getContactName() == "") {
							form.blockSubmit = true;
							form.message = "**WARN no applicant or applicant name empty. ";
							expression.setReturn(form);
						} else {
							newPersonName.value = recordContact.getContactName();
							expression.setReturn(newPersonName);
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


		if (designatedPerson.value != null && designatedPerson.value.equals(String("Non-Michigan Licensed Pharmacist"))) {
			designatedPerson.hidden = false;
			designatedPerson.required = true;
			expression.setReturn(designatedPerson);

			newPersonName.hidden = false;
			newPersonName.required = true;
			newPersonName.readOnly = false;
			expression.setReturn(newPersonName);

			//newPersonState.value = ""
			newPersonState.hidden = false;
			newPersonState.readOnly = false;
			expression.setReturn(newPersonState);

			//newPersonLic.value = ""
			newPersonLic.hidden = false;
			newPersonLic.required = true;
			expression.setReturn(newPersonLic);
		}


		else if (designatedPerson.value != null && designatedPerson.value.equals(String("Facility Manager"))) {
			newPersonState.hidden = true;
			newPersonState.required = false;
			newPersonState.value = ""
			expression.setReturn(newPersonState);

			newPersonLic.hidden = true;
			newPersonLic.required = false;
			newPersonLic.value = ""
			expression.setReturn(newPersonLic);
		}


		var tableName = "PIC HISTORY WDIST";
		var asitArray = loadASITable(tableName, parentCapId);

		if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
			var activePic = false;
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
				currPersonEndD.required = true;
				expression.setReturn(currPersonEndD);
			} else {
				currPersonEndD.readOnly = true;
				expression.setReturn(currPersonEndD);
			}
		}
	}
}
catch (err) {
	form.message = "Error: " + err.message
	//expression.setReturn(form)
}
