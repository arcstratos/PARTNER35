/*------------------------------------------------------------------------------------------------------/
| Program		: HEALTH_REINSTATEMENT_ASI_ONLOAD_FORM.js
| SMS			: PRJAUT-2019-00027 - Health Reinstatement Record and Fees 
| Created by	: Asma'a Taijoon
| Created at	: 03/19/2019
/------------------------------------------------------------------------------------------------------*/
var aa = expression.getScriptRoot();
var GLOBAL_EVAL = eval;
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
function getScriptText(vScriptName) {
	var servProvCode = aa.getServiceProviderCode();
	if (arguments.length > 1) servProvCode = arguments[1]; // use different serv prov code
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		var emseScript = emseBiz.getScriptByPK(servProvCode, vScriptName, "ADMIN");
		return emseScript.getScriptText() + "";
	} catch (err) {
		return "";
	}
}

var licenseExpirationDate = expression.getValue("ASI::REINSTATEMENT RECLASSIFICATION::License Expiration Date");
var licenseNumber = expression.getValue("ASI::REINSTATEMENT RECLASSIFICATION::License Number");
var licenseType = expression.getValue("ASI::REINSTATEMENT RECLASSIFICATION::License Type");
var form = expression.getValue("ASI::FORM");
licenseType.readOnly = true;
licenseExpirationDate.readOnly = true;

if (licenseNumber.value != "") {
	var capId = aa.cap.getCapID(licenseNumber.value);
	if (capId.getSuccess()) {
		capId = capId.getOutput();
		fillFields(capId);
	} else {
		licenseNumber.message = "Invalid license number";
		licenseExpirationDate.value = "";
		licenseType.value = "";
		form.blockSubmit = true;
	}
}
expression.setReturn(licenseExpirationDate);
expression.setReturn(licenseType);
expression.setReturn(licenseNumber);
expression.setReturn(form);

function fillFields(contractRecord) {
	var reinstatementStatuses = ["Revoked", "Disciplinary Limited", "Lapsed - Disciplinary Limited", "Lapsed - Limited", "Lapsed - Suspended", "Lapsed - Voluntary Limited", "Limited", "Suspended", "Suspended - Summary", "Voluntary Limited"];

	var cap = aa.cap.getCap(contractRecord).getOutput();
	var capType = String(cap.getCapType());
	var status = cap.getCapStatus();

	if (capType.split("/")[0] == "Licenses" && capType.split("/")[3] == "License") {
		if (reinstatementStatuses.indexOf(status) != -1) {
			var exp = aa.expiration.getLicensesByCapID(contractRecord);
			if (exp.getSuccess()) {
				exp = exp.getOutput();
				var expDate = aa.expiration.getLicensesByCapID(capId).getOutput().getB1Expiration().getExpDateString();
				var sysDate = aa.date.parseDate(expDate);
				var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "MM/DD/YYYY");
				licenseExpirationDate.value = sysDateMMDDYYYY;
			}
			licenseType.value = cap.getCapModel().getAppTypeAlias();

			licenseNumber.message = "";
			form.blockSubmit = false;
		} else {
			licenseNumber.message = "This license is not in an appropriate status.";
			licenseExpirationDate.value = "";
			licenseType.value = "";
			form.blockSubmit = true;
		}
	} else {
		licenseNumber.message = "Invalid license number";
		licenseExpirationDate.value = "";
		licenseType.value = "";
		form.blockSubmit = true;
	}
}

function getCapID() {
	var capID1 = expression.getValue("$$capID1$$").value;
	var capID2 = expression.getValue("$$capID2$$").value;
	var capID3 = expression.getValue("$$capID3$$").value;
	return aa.cap.getCapID(capID1, capID2, capID3).getOutput();
}
