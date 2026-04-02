/*------------------------------------------------------------------------------------------------------/
| Program		: OCC_REINS_ASI__ONLOAD_FORM_ACA.js
| Event			: 
| SMS			: PRJAUT-2019-00022 - Occ Reinstatement Record Info and Fees US #2
| Usage			: 
| Notes			:  
| Created by	: ATARAZI
| Created at	: 03/03/2019 10:33:34
|
/------------------------------------------------------------------------------------------------------*/
var aa = expression.getScriptRoot();
var GLOBAL_EVAL = eval;
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", false, true));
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

var licenseExpirationDate = expression.getValue("ASI::OCC REINSTATEMENT::License Expiration Date");
var licenseNumber = expression.getValue("ASI::OCC REINSTATEMENT::License Number");
var licenseType = expression.getValue("ASI::OCC REINSTATEMENT::License Type");
var form = expression.getValue("ASI::FORM");
licenseType.readOnly = true;
licenseExpirationDate.readOnly = true;
licenseNumber.readOnly = true;
var capId = getCapID();
var pCapId = getParent();

licenseNumber.value = String(pCapId.getCustomID());
fillFields(pCapId);

expression.setReturn(licenseExpirationDate);
expression.setReturn(licenseType);
expression.setReturn(licenseNumber);
expression.setReturn(form);

function fillFields(pCapID) {
	var cap = aa.cap.getCap(pCapID).getOutput();
	var capType = String(cap.getCapType());
	var status = cap.getCapStatus();
	if (capType.split("/")[0] == "Licenses" && capType.split("/")[3] == "License") {
		if (status == "Revoked") {
			var exp = aa.expiration.getLicensesByCapID(pCapID);
			if (exp.getSuccess()) {
				exp = exp.getOutput();
				var expDate = aa.expiration.getLicensesByCapID(pCapID).getOutput().getB1Expiration().getExpDateString();
				var sysDate = aa.date.parseDate(expDate);
				var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "MM/DD/YYYY");
				licenseExpirationDate.value = sysDateMMDDYYYY;

			}
			licenseType.value = cap.getCapModel().getAppTypeAlias();

			licenseNumber.message = "";
			form.blockSubmit = false;
		} else {
			licenseNumber.message = "This license is not revoked.";
			form.blockSubmit = true;
		}
	} else {
		licenseNumber.message = "Invalid license number";
		form.blockSubmit = true;
	}
}

function getCapID() {
	var capID1 = expression.getValue("$$capID1$$").value;
	var capID2 = expression.getValue("$$capID2$$").value;
	var capID3 = expression.getValue("$$capID3$$").value;
	return aa.cap.getCapID(capID1, capID2, capID3).getOutput();
}