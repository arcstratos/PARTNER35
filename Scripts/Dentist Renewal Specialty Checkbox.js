/*------------------------------------------------------------------------------------------------------/
| Program : Dentist Renewal Specialty Checkbox.js
| Event   : Expression on Custom Fields for DH Renewal
|
| Developed By: Tony L. - BSTI
|
| Usage   : Will set the specialty checkboxes to readOnly on the renewal based on which ones
|			are active on the Parent License Record.
|
| Function:
|
| Version: 	1
|
/------------------------------------------------------------------------------------------------------*/

var useCustomScriptFile = true;  // if true, use Events->Custom Script, else use Events->Scripts->INCLUDES_CUSTOM
var msg = "";

// get the EMSE biz object
aa = expression.getScriptRoot();
var SCRIPT_VERSION = 3.22;
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS"));
eval(getScriptText("INCLUDES_CUSTOM",null,useCustomScriptFile));

function getScriptText(vScriptName, servProvCode, useProductScripts) {
	if (!servProvCode)  servProvCode = aa.getServiceProviderCode();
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

function getParentLicenseCapID4Expression(itemCap)
{
	if (itemCap == null || aa.util.instanceOfString(itemCap))
	{
		return null;
	}

	var licenseCap = null;
	try{
	var result2 = aa.cap.getProjectByChildCapID(itemCap, "Renewal", null);
	if(result2.getSuccess())
		{
			licenseProjects = result2.getOutput();
			if (licenseProjects != null && licenseProjects.length > 0)
			{
			licenseProject = licenseProjects[0];
			return licenseProject.getProjectID();
			}
		}

	var result = aa.cap.getProjectByChildCapID(itemCap, "EST", null);
    	if(result.getSuccess())
	{
		projectScriptModels = result.getOutput();
		if (projectScriptModels != null && projectScriptModels.length > 0)
		{
		projectScriptModel = projectScriptModels[0];
		licenseCap = projectScriptModel.getProjectID();
		return licenseCap;
		}
	}


	logDebug("**WARNING: Could not find parent license Cap for child CAP(" + itemCap + "): ");
		  return false;

	}
	catch(err){
		logDebug("(getParentLicenseCapID1) A JavaScript Error occured: " + err.message + " at line " + err.lineNumber + " stack: "+ err.stack);
	}


}

function isInArray(arr, val) {
	if (arr && arr.length > 0) {
		for (var obj in arr) {
			if (arr[obj] == val) {
				return true;
			}
		}
	}

	return false;
}

var capId = null;

var servProvCode=expression.getValue("$$servProvCode$$").value;
var thisForm=expression.getValue("ASI::FORM");
var altID=expression.getValue("CAP::capModel*altID").value;
var id1 = expression.getValue("$$capID1$$").value;
var id2 = expression.getValue("$$capID2$$").value;
var id3 = expression.getValue("$$capID3$$").value;

if(id1 == null || id1 == ""
	|| id2 == null || id2 == ""
	|| id3 == null || id3 == ""){
		capId = aa.cap.getCapID(altID).getOutput();
	}
	else{
		capId = aa.cap.getCapID(id1,id2,id3).getOutput();
	}

parentCapId = getParentLicenseCapID4Expression(capId); //

var endo = expression.getValue("ASI::DDS SPECIALTIES::Endodontics");
var orMx = expression.getValue("ASI::DDS SPECIALTIES::Oral and Maxillofacial Surgery");
var orPa = expression.getValue("ASI::DDS SPECIALTIES::Oral Pathology");
var orth = expression.getValue("ASI::DDS SPECIALTIES::Orthodontics");
var pdDn = expression.getValue("ASI::DDS SPECIALTIES::Pediatric Dentistry");
var pros = expression.getValue("ASI::DDS SPECIALTIES::Prosthodontics");
var peri = expression.getValue("ASI::DDS SPECIALTIES::Periodontics");

var totalRowCount = expression.getTotalRowCount();
try {
	var dentistSpecialtyArray = getDentistSpecialty("Active",parentCapId);
	var formMessage = []
	formMessage.push("parentCapId = " + parentCapId)
	formMessage.push("capId = " + capId)
	formMessage.push("parent specailties = " + dentistSpecialtyArray.join(", "))

	var specialtyObjs = {
		"Endodontics": {"isCurrent": false, "object": endo},
		"Oral and Maxillofacial Surgery": {"isCurrent": false, "object": orMx},
		"Oral Pathology": {"isCurrent": false, "object": orPa},
		"Orthodontics": {"isCurrent": false, "object": orth},
		"Pediatric Dentistry": {"isCurrent": false, "object": pdDn},
		"Prosthodontics": {"isCurrent": false, "object": pros},
		"Periodontics": {"isCurrent": false, "object": peri}
	}

	var setDefaultCheckboxes = true
	for (s in specialtyObjs) {
		specialtyObjs[s].isCurrent = isInArray(dentistSpecialtyArray, ""+s)
		if (specialtyObjs[s].object.value == "CHECKED") setDefaultCheckboxes = false
	}
	formMessage.push("setDefaultCheckboxes = " + setDefaultCheckboxes)

	for (s in specialtyObjs) {
		if (!specialtyObjs[s].isCurrent) {
			specialtyObjs[s].object.readOnly = true;
			if (setDefaultCheckboxes) specialtyObjs[s].object.value="UNCHECKED"
			formMessage.push(s + ":  ReadOnly = true, value = UNCHECKED")
		}
		else {
			specialtyObjs[s].object.readOnly = false;
			expression.setReturn(specialtyObjs[s].object);
			if (setDefaultCheckboxes) specialtyObjs[s].object.value="CHECKED";
			formMessage.push(s + ":  ReadOnly = false, value = CHECKED")
		}
		expression.setReturn(specialtyObjs[s].object);
	}
}
catch (err) {
	formMessage.push("ERROR: " + err.message)
	thisForm.message = formMessage.join("<BR>")
	expression.setReturn(thisForm)
}

//thisForm.message = formMessage.join("<BR>")
//thisForm.blockSubmit = true;
//expression.setReturn(thisForm)
