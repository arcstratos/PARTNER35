/*------------------------------------------------------------------------------------------------------/
| Program : Dentist Specialty Application Checkbox AA.js
| Event   : Expression on Custom Fields for Dentist Specialty Application
|
| Developed By: Jason Plaisted - Accela - Customer Success Manager
|
| Usage   : Will set the specialty checkboxes to readOnly on the Specialty Application based on which ones 
|           are active on the Parent License Record.
|
| Function: 
|
| Version:  1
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

var endo = expression.getValue("ASI::DDS SPECIALTIES::Endodontics");
var orMx = expression.getValue("ASI::DDS SPECIALTIES::Oral and Maxillofacial Surgery");
var orPa = expression.getValue("ASI::DDS SPECIALTIES::Oral Pathology");
var orth = expression.getValue("ASI::DDS SPECIALTIES::Orthodontics");
var pdDn = expression.getValue("ASI::DDS SPECIALTIES::Pediatric Dentistry");
var pros = expression.getValue("ASI::DDS SPECIALTIES::Prosthodontics");
var peri = expression.getValue("ASI::DDS SPECIALTIES::Periodontics");
var vLicenseNumber = expression.getValue("ASI::LICENSE INFORMATION::License Number");
var totalRowCount = expression.getTotalRowCount();

try{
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
    
        var dentistSpecialtyArray = getDentistSpecialty("Active",parentCapId);
        var formMessage = "parentCapId = " + parentCapId + "<br>";
        //formMessage += "dentistSpecialtyArray = " + dentistSpecialtyArray.toString();
    
            
            if(endo.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Endodontics')){
                endo.setValue("CHECKED");    
                endo.readOnly=true;
            
            
            if(orMx.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Oral and Maxillofacial Surgery')){
                orMx.setValue("CHECKED");
                orMx.readOnly=true;
            }
            
            if(orPa.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Oral Pathology')){
                orPa.setValue("CHECKED");
                orPa.readOnly=true;
            }
            
            if(orth.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Orthodontics')){
                orth.setValue("CHECKED");
                orth.readOnly=true;
            }
            
            if(pdDn.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Pediatric Dentistry')){
                pdDn.setValue("CHECKED");
                pdDn.readOnly=true;
            }
            
            if(pros.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Prosthodontics')){
                pros.setValue("CHECKED");
                pros.readOnly=true;
            }
            
            if(peri.value != "CHECKED" && isInArray(dentistSpecialtyArray,'Periodontics')){
                peri.setValue("CHECKED");
                peri.readOnly=true;
            }
                    
            expression.setReturn(vLicenseNumber);
            expression.setReturn(endo);
            expression.setReturn(orMx);
    		expression.setReturn(orPa);
    		expression.setReturn(orth);
    		expression.setReturn(pdDn);
    		expression.setReturn(pros);
    		expression.setReturn(peri);
            
            //thisForm.message = formMessage;
            expression.setReturn(thisForm);
        }
        else{
                
            //Specialty has already been submitted; locking values from editing 
                if(endo.value == "CHECKED"){
                    // 
                    endo.readOnly=true;
                    expression.setReturn(endo);
                }
                
                if(orMx.value == "CHECKED"){
                    orMx.readOnly=true;
                    expression.setReturn(orMx);
                }
                if(orPa.value == "CHECKED"){
                    // 
                    orPa.readOnly=true;
                    expression.setReturn(orPa);
                }
                
                if(orth.value == "CHECKED"){
                    orth.readOnly=true;
                    expression.setReturn(orth);
                }
                if(pdDn.value == "CHECKED"){
                    // 
                    pdDn.readOnly=true;
                    expression.setReturn(pdDn);
                }
                
                if(pros.value == "CHECKED"){
                    pros.readOnly=true;
                    expression.setReturn(pros);
                }
                if(peri.value == "CHECKED"){
                    // 
                    peri.readOnly=true;
                    expression.setReturn(peri);
                }
                
                vLicenseNumber.readOnly=true;
                expression.setReturn(vLicenseNumber);
            
        }
    }
}
catch(err){
	thisForm.message = err;
	expression.setReturn(thisForm)
}