/*------------------------------------------------------------------------------------------------------/
| Program : Dental Hygienist Specialty Checkbox.js
| Event   : Expression on Custom Fields for DH Specialty Application
|
| Developed By: Tony L. - BSTI
|
| Usage   : Will set the specialty checkboxes to readOnly on the Specialty based on which ones 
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

	var result = aa.cap.getProjectByChildCapID(itemCap, "", null);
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

var locAnes=expression.getValue("ASI::DENTAL HYGIENIST SPECIALITY::Local Anesthesia");
var nitOx=expression.getValue("ASI::DENTAL HYGIENIST SPECIALITY::Nitrous Oxide");

var totalRowCount = expression.getTotalRowCount();

var denHysSpecialtyArray = getDentalHigienistSpecialty("Active",parentCapId);
var formMessage = "parentCapId = " + parentCapId + "<br>";

	if(!isInArray(denHysSpecialtyArray,'Local Anesthesia')){
		locAnes.readOnly=false;
	}else{ 
		locAnes.readOnly=true;
		locAnes.value="CHECKED";
	}
	
	if(!isInArray(denHysSpecialtyArray,'Nitrous Oxide')){
		nitOx.readOnly=false;

	}else{ 
		nitOx.readOnly=true;
		nitOx.value="CHECKED";
	} 
	
	if(isInArray(denHysSpecialtyArray,'Nitrous Oxide') && isInArray(denHysSpecialtyArray,'Local Anesthesia')){
		thisForm.message = "This license already has all available specialties."
		thisForm.blockSubmit= true;
		
	}
	
	expression.setReturn(locAnes);
	expression.setReturn(nitOx);
	expression.setReturn(thisForm);
	//locAnes.message = formMessage;
	//expression.setReturn(locAnes);