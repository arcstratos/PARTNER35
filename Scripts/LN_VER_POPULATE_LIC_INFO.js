/*
* PRJAUT-2019-00165 - License Verification Information Population US#1
* Author: Yazan Barghouth
* Date: 4/11/2019
* onSubmit, onPopulate VERIFICATION INFORMATION::License Number
* Expression Name: LN_VER_POPULATE_LIC_INFO
*/
var servProvCode = expression.getValue("$$servProvCode$$").value;
var licNumFld = expression.getValue("ASI::VERIFICATION INFORMATION::License Number");
var asiForm = expression.getValue("ASI::FORM");

var lholderNameFld = expression.getValue("ASI::VERIFICATION INFORMATION::License Holder Name");
var profFld = expression.getValue("ASI::VERIFICATION INFORMATION::Profession");
var licStatusFld = expression.getValue("ASI::VERIFICATION INFORMATION::License Status");

var totalRowCount = expression.getTotalRowCount();

try {
	if (licNumFld.value != null && licNumFld.value != "") {
		validateAndPopulateFields();
	}
}
catch (err) {
	asiForm.message = "Error occured:" + err.message
	//expression.setReturn(asiForm);
}

function validateAndPopulateFields() {
	var aa = expression.getScriptRoot();
	var licRecCapId = aa.cap.getCapID(licNumFld.value);
	if (!licRecCapId.getSuccess()) {

		//clear fields
		licStatusFld.value = "";
		expression.setReturn(licStatusFld);
		profFld.value = "";
		expression.setReturn(profFld);
		lholderNameFld.value = "";
		expression.setReturn(lholderNameFld);

		doBlockSubmit("This license record does not exist. Enter a valid 10-digit license number.");

		return false;
	}//lic num not OK

	licRecCapId = licRecCapId.getOutput();
	var licRecCap = aa.cap.getCap(licRecCapId).getOutput();

	//populate rec status
	licStatusFld.value = licRecCap.getCapStatus();
	expression.setReturn(licStatusFld);

	//populate rec type
	profFld.value = licRecCap.getCapType().getType();
	expression.setReturn(profFld);

	//populate lic holder name
	var peopleResult = aa.people.getCapContactByCapID(licRecCapId);
	if (!peopleResult.getSuccess()) {
		return false;
	}

	peopleResult = peopleResult.getOutput();
	for ( var pp in peopleResult) {
		if (peopleResult[pp].getPeople().contactType != "License Holder")
			continue;

		//found License Holder
		var licHolderPpl = peopleResult[pp].getPeople();
		var licHolderName = "";

		if ((""+licHolderPpl.getContactTypeFlag()).toLowerCase() == "organization") {
			licHolderName = licHolderPpl.getBusinessName()
			licHolderName = licHolderName.trim();
		}

		else {
			if (licHolderPpl.firstName) {
				licHolderName = licHolderPpl.firstName + " ";
			}
			if (licHolderPpl.middleName) {
				licHolderName += licHolderPpl.middleName + " ";
			}
			if (licHolderPpl.lastName) {
				licHolderName += licHolderPpl.lastName;
			}
			licHolderName = licHolderName.trim();
		}

		lholderNameFld.value = licHolderName;
		expression.setReturn(lholderNameFld);
		return true;
	}//for all ppl
	return false;
}

function doBlockSubmit(message) {
	asiForm.message = message;
	asiForm.blockSubmit = true;
	expression.setReturn(asiForm);
}
