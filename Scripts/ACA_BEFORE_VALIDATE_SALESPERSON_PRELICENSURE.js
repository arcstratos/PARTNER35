/*------------------------------------------------------------------------------------------------------/
| Program : ACA_BEFORE_VALIDATE_SALESPERSON_PRELICENSURE.js
| Event : Page Flow script
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
 | START User Configurable Parameters
 |
 |     Only variables in the following section may be changed.  If any other section is modified, this
 |     will no longer be considered a "Master" script and will not be supported in future releases.  If
 |     changes are made, please add notes above.
 /------------------------------------------------------------------------------------------------------*/
 var showMessage = false; // Set to true to see results in popup window
 var showDebug = false; // Set to true to see debug messages in popup window
 var useAppSpecificGroupName = false; // Use Group name when populating App
 // Specific Info Values
 var useTaskSpecificGroupName = false; // Use Group name when populating Task
 // Specific Info Values
 var cancel = false;
 var currentUserID = aa.env.getValue("CurrentUserID");
 if (currentUserID.indexOf("PUBLICUSER") == 0) { currentUserID = "ADMIN"; publicUser = true }  // ignore public users
 /*------------------------------------------------------------------------------------------------------/
  | END User Configurable Parameters
  /------------------------------------------------------------------------------------------------------*/
 var startDate = new Date();
 var startTime = startDate.getTime();
 var message = ""; // Message String
 var debug = ""; // Debug String
 var br = "<BR>"; // Break Tag
 
 var useSA = false;
 var SA = null;
 var SAScript = null;
 var bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_FOR_EMSE");
 if (bzr.getSuccess() && bzr.getOutput().getAuditStatus() != "I") {
     useSA = true;
     SA = bzr.getOutput().getDescription();
     bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_INCLUDE_SCRIPT");
     if (bzr.getSuccess()) {
         SAScript = bzr.getOutput().getDescription();
     }
 }
 
 if (SA) {
     eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", SA));
     eval(getScriptText(SAScript, SA));
 } else {
     eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
 }
 
 eval(getMasterScriptText("INCLUDES_CUSTOM"));
 
 function getScriptText(vScriptName) {
     var servProvCode = aa.getServiceProviderCode();
     if (arguments.length > 1)
         servProvCode = arguments[1]; // use different serv prov code
     vScriptName = vScriptName.toUpperCase();
     var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
     try {
         var emseScript = emseBiz.getScriptByPK(servProvCode, vScriptName, "ADMIN");
         return emseScript.getScriptText() + "";
     } catch (err) {
         return "";
     }
 }
 
 
 function getMasterScriptText(vScriptName) {
     vScriptName = vScriptName.toUpperCase();
     var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
     try {
         var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
         return emseScript.getScriptText() + "";
     }
     catch (err) {
         return "";
     }
 }
 
 var cap = aa.env.getValue("CapModel");
 var capId = cap.getCapID();
 appTypeResult = cap.getCapType();
 appTypeAlias = appTypeResult.getAlias();
 appTypeString = appTypeResult.toString();
 appTypeArray = appTypeString.split("/");
 var parentId = cap.getParentCapID();
 
 /*------------------------------------------------------------------------------------------------------/
  | Start Parent License Number Auto Population
  /-----------------------------------------------------------------------------------------------------*/
 try {
     var completionDateValue = ""+getFieldValue("Date of Completion", cap.getAppSpecificInfoGroups());
     var cuttOffDate = new Date();
     cuttOffDate.setHours(0,0,0,0);
     cuttOffDate.setFullYear(cuttOffDate.getFullYear() -3);

     var completionTime = Date.parse(completionDateValue);
     var cuttOffTime = cuttOffDate.getTime();

     if (isNaN(completionTime) || completionTime < cuttOffTime) {
        blockAndShowError("Prelicensure education must have been completed within the 36-month period preceding the date of this application.");
     }
 }
 catch(err) {
     logDebug("ERROR in ACA_BEFORE_VALIDATE_SALESPERSON_PRELICENSURE: " + err.message)
 }
 
 /*------------------------------------------------------------------------------------------------------/
  | End Parent License Number Auto Population
  /-----------------------------------------------------------------------------------------------------*/
 

  function blockAndShowError(errMsg) {
    if (typeof controlString == "undefined" || controlString == "Pageflow" || controlString == "") {
        aa.env.setValue("ErrorCode", "1");
        aa.env.setValue("ErrorMessage", errMsg);
    } else {
        cancel = true;
        comment(errMsg);
    }
}

