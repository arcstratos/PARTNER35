/*------------------------------------------------------------------------------------------------------/
| Program : Nursing RN Amendment Specialty Checkbox.js
| Event   : Expression on Custom Fields for RN Renewal
|
| Developed By: Jason Plaisted - Accela - Customer Success Manager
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
var SCRIPT_VERSION = "3.2.2";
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
var pId1 = expression.getValue("$$parentCapID1$$").value;
var pId2 = expression.getValue("$$parentCapID2$$").value;
var pId3 = expression.getValue("$$parentCapID3$$").value;

var pCapId

if(id1 == null || id1 == ""
	|| id2 == null || id2 == ""
	|| id3 == null || id3 == ""){
		capId = aa.cap.getCapID(altID).getOutput();
	}
	else{
		capId = aa.cap.getCapID(id1,id2,id3).getOutput();
	}

var vLicenseNumber = expression.getValue("ASI::LICENSE INFORMATION::License Number");
var vClinicalNurseSpecialist=expression.getValue("ASI::SPECIALTY CERTIFICATION::Clinical Nurse Specialist");
var vNurseAnesthetist=expression.getValue("ASI::SPECIALTY CERTIFICATION::Nurse Anesthetist");
var vNurseMidwife=expression.getValue("ASI::SPECIALTY CERTIFICATION::Nurse Midwife");
var vNursePractitioner=expression.getValue("ASI::SPECIALTY CERTIFICATION::Nurse Practitioner");
	
	
if (isEmpty(vLicenseNumber.getValue())){
	parentCapId = getParentByCapId(capId);
	if(!parentCapId) parentCapId = getPartialCapID(capId);
	if(!parentCapId) parentCapId = getParentLicenseCapID4Expression(capId); // 
	if (!parentCapId) parentCapId = aa.cap.getCapID(pId1,pId2,pId3).getOutput();

	if(parentCapId){
			pLicArray = String(parentCapId).split("-"); 
			pCapId = aa.cap.getCapID(pLicArray[0],pLicArray[1],pLicArray[2]).getOutput();
			pCapIdString = pCapId.getCustomID();
			
			if(isEmpty(vLicenseNumber.getValue())){
				vLicenseNumber.setValue(pCapIdString);
			}
			vLicenseNumber.readOnly=true;
		}
		else{
			vLicenseNumber.readOnly=false;
		}

	var vClinicalNurseSpecialistArray = getRegisteredNurseSpecialty("Active",parentCapId);
	var formMessage = "parentCapId = " + parentCapId + "<br>";
	//formMessage += "vClinicalNurseSpecialistArray = " + vClinicalNurseSpecialistArray.toString();

		
		if(vClinicalNurseSpecialist.value != "CHECKED" && isInArray(vClinicalNurseSpecialistArray,'Clinical Nurse Specialist')){
			// If Clinical Nurse Specialist is not a specialty then set read only to true
			vClinicalNurseSpecialist.setValue("CHECKED");	
			vClinicalNurseSpecialist.readOnly=true;
		}
		
		if(vNurseAnesthetist.value != "CHECKED" && isInArray(vClinicalNurseSpecialistArray,'Nurse Anesthetist')){
			vNurseAnesthetist.setValue("CHECKED");
			vNurseAnesthetist.readOnly=true;
		}
		
		if(vNurseMidwife.value != "CHECKED" && isInArray(vClinicalNurseSpecialistArray,'Nurse Midwife')){
			vNurseMidwife.setValue("CHECKED");
			vNurseMidwife.readOnly=true;
		}
			
		if(vNursePractitioner.value != "CHECKED" && isInArray(vClinicalNurseSpecialistArray,'Nurse Practitioner')){
			vNursePractitioner.setValue("CHECKED");
			vNursePractitioner.readOnly=true;
		}
		
		expression.setReturn(vLicenseNumber);
		expression.setReturn(vClinicalNurseSpecialist);
		expression.setReturn(vNurseAnesthetist);
		expression.setReturn(vNurseMidwife);
		expression.setReturn(vNursePractitioner);
		
		//thisForm.message = formMessage;
		expression.setReturn(thisForm);
}
else{
		
	//Specialty has already been submitted; locking values from editing 
		if(vClinicalNurseSpecialist.value == "CHECKED"){
			// If Clinical Nurse Specialist is not already checked then set read only to true	
			vClinicalNurseSpecialist.readOnly=true;
			expression.setReturn(vClinicalNurseSpecialist);
		}
		
		if(vNurseAnesthetist.value == "CHECKED"){
			vNurseAnesthetist.readOnly=true;
			expression.setReturn(vNurseAnesthetist);
		}
		
		if(vNurseMidwife.value == "CHECKED"){
			vNurseMidwife.readOnly=true;
			expression.setReturn(vNurseMidwife);
		}
			
		if(vNursePractitioner.value == "CHECKED"){
			vNursePractitioner.readOnly=true;
			expression.setReturn(vNursePractitioner);
		}
		
		vLicenseNumber.readOnly=true;
		expression.setReturn(vLicenseNumber);
	
}