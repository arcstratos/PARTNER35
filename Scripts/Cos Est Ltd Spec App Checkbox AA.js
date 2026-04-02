/*------------------------------------------------------------------------------------------------------/
| Program : Cos Est Ltd Spec App Checkbox AA.js
| Event   : Expression on Custom Fields for Cos Est Ltd Specialty Application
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

var skin = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Skin Care Services");
var mani = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Manicuring Services");
var elec = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Electrology");
var natu = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Natural Hair Cultivation");
var totalRowCount = expression.getTotalRowCount();

try{
        parentCapId = getParentByCapId(capId);
        if(!parentCapId) parentCapId = getPartialCapID(capId);
        if(!parentCapId) parentCapId = getParentLicenseCapID4Expression(capId); // 
        if (!parentCapId) parentCapId = aa.cap.getCapID(pId1,pId2,pId3).getOutput();
        
        var cosServRend = getCosServicesRendered("Active",parentCapId);
        var formMessage = "parentCapId = " + parentCapId + "<br>";
        //formMessage += "cosServRend = " + cosServRend.toString();
    
            
            if(skin.value != "CHECKED" && isInArray(cosServRend,'Skin Care Services')){
                skin.setValue("CHECKED");    
                //skin.readOnly=true;
            
            
            if(mani.value != "CHECKED" && isInArray(cosServRend,'Manicuring Services')){
                mani.setValue("CHECKED");
                //mani.readOnly=true;
            }
            
            if(elec.value != "CHECKED" && isInArray(cosServRend,'Electrology')){
                elec.setValue("CHECKED");
                //elec.readOnly=true;
            }
            
            if(natu.value != "CHECKED" && isInArray(cosServRend,'Natural Hair Cultivation')){
                natu.setValue("CHECKED");
                //natu.readOnly=true;
            }

            expression.setReturn(skin);
            expression.setReturn(mani);
    		expression.setReturn(elec);
    		expression.setReturn(natu);
            
            //thisForm.message = formMessage;
            expression.setReturn(thisForm);
        }
        else{
                
            //Specialty has already been submitted; locking values from editing 
                if(skin.value == "CHECKED"){
                    // 
                    //skin.readOnly=true;
                    expression.setReturn(skin);
                }
                
                if(mani.value == "CHECKED"){
                    //mani.readOnly=true;
                    expression.setReturn(mani);
                }
                if(elec.value == "CHECKED"){
                    // 
                    //elec.readOnly=true;
                    expression.setReturn(elec);
                }
                
                if(natu.value == "CHECKED"){
                    //natu.readOnly=true;
                    expression.setReturn(natu);
                }
        }
}
catch(err){
	thisForm.message = err;
	expression.setReturn(thisForm)
}