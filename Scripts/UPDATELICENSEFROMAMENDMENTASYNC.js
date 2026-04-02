/*------------------------------------------------------------------------------------------------------/
| Program : UPDATELICENSEFROMAMENDMENTASYNC.js
| Event   : ConvertToRealCapAfter
|
| Usage   : Run report and send async.
|
| Client  : Michigan Bureau of Professional Licensing
| Author  : Jason Plaisted
| Action# : N/A
|
| Notes   :
|
|
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
| START User Configurable Parameters
|
|     Only variables in the following section may be changed.  If any other section is modified, this
|     will no longer be considered a "Master" script and will not be supported in future releases.  If
|     changes are made, please add notes above.
/------------------------------------------------------------------------------------------------------*/

// ********************************************************************************************************************************
//	Env Paramters Below
// ********************************************************************************************************************************
var servProvCode = aa.env.getValue("ServProvCode");			// Service Provider Code
var vCapId = aa.env.getValue("CapID");
var reportUser = aa.env.getValue("ReportUser"); 			// AA User
var errorEmailTo = aa.env.getValue("ErrorEmailTo");			// To Email Address handle Error Message
var debugEmailTo = aa.env.getValue("DebugEmailTo");			// To Email Address handle Debug Message
var waitTime = aa.env.getValue("WaitTime");
var systemMailFrom = aa.env.getValue("SystemMailFrom");

/*
	// Variables for testing
	servProvCode = "MILARA";
	vCapId = "4704334143MOD17994";
	reportUser = "ADMIN";
	errorEmailTo = "thelenc10@michigan.gov";
	debugEmailTo = "thelenc10@michigan.gov";
	waitTime = 1000;
	systemMailFrom = "LARA-BPL@michigan.gov";
*/

var useAppSpecificGroupName = false;
var currentUserGroup = null;
var systemUserObj = null; 
var currentUserID = reportUser;
var agencyReplyEmail = systemMailFrom;
var capId = vCapId;

if(matches(waitTime,null,undefined,"")) waitTime = 10000;
else waitTime = parseInt(waitTime);
var useProductInclude = true; //  set to true to use the "productized" include file (events->custom script), false to use scripts from (events->scripts)
var useProductScript = true;  // set to true to use the "productized" master scripts (events->master scripts), false to use scripts from (events->scripts)

eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS",null,useProductScript));
eval(getScriptText("INCLUDES_CUSTOM",null,useProductInclude));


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

var acaURL = lookup("ACA_CONFIGS","ACA_SITE");
acaURL = acaURL.substr(8,acaURL.toUpperCase().indexOf("/ADMIN"));


showDebug = true;
var debug = "";
var error = "";
var message =	"";	
var br = "<BR/>";

// 

logDebug("Starting async script. Waiting " + waitTime + " milliseconds to execute...");
wait(waitTime);  //7 seconds in milliseconds
logDebug("Done waiting, it's been: " + waitTime + "milliseconds");
try{
// ********************************************************************
printEnv();
// ***********************************************************************
handleEnvParamters();

	if(currentUserID != null) {
		systemUserObj = aa.person.getUser(currentUserID).getOutput();  	// Current User Object
	}

	var sysDate = aa.date.getCurrentDate();
	var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(),sysDate.getDayOfMonth(),sysDate.getYear(),"");
	var capIDString = capId.getCustomID();
	var cap = aa.cap.getCap(capId).getOutput();
	var appTypeResult = cap.getCapType();
	var appTypeAlias = appTypeResult.getAlias();
	var appTypeString = appTypeResult.toString();
	var appTypeArray = appTypeString.split("/");
	var capName = cap.getSpecialText();
	var capStatus = cap.getCapStatus();
	var partialCap = !cap.isCompleteCap();
	var fileDateObj = cap.getFileDate();
	var fileDate = "" + fileDateObj.getMonth() + "/" + fileDateObj.getDayOfMonth() + "/" + fileDateObj.getYear();
	var fileDateYYYYMMDD = dateFormatted(fileDateObj.getMonth(),fileDateObj.getDayOfMonth(),fileDateObj.getYear(),"YYYY-MM-DD");
	var AInfo = new Array();
	loadAppSpecific(AInfo);
	
	logDebug("<B>EMSE Script Results for " + capIDString + "</B>");
	logDebug("capId = " + capId.getClass());
	logDebug("cap = " + cap.getClass());
	logDebug("currentUserID = " + currentUserID);
	logDebug("appTypeString = " + appTypeString);
	logDebug("appTypeAlias = " + appTypeAlias);
	logDebug("capName = " + capName);
	logDebug("capStatus = " + capStatus);
	logDebug("fileDate = " + fileDate);
	logDebug("fileDateYYYYMMDD = " + fileDateYYYYMMDD);
	logDebug("sysDateMMDDYYYY = " + sysDateMMDDYYYY);

	var LICENSESTATE = "MI";
	var success = updateLicenseFromAmendment(capId);
	
	if (capIDString.indexOf("XXXXXXXXXX") != -1){
		updateAltIDAmend(capId);
	}
	
	if(errorEmailTo != null && errorEmailTo != "" && success == false) {
		aa.sendMail(systemMailFrom, errorEmailTo, "", "Errors occurs in Sending Report Script", error);
	}

	if(debugEmailTo != null && debugEmailTo != "") {
		aa.sendMail(systemMailFrom, debugEmailTo, "", "Debug Information in Sending Report Script", debug);
	}
}
catch(err){
	logDebug("(UPDATELICENSEFROMAMENDMENTASYNC) A JavaScript Error occured: " + err.message + " at line " + err.lineNumber + " stack: "+ err.stack);
	aa.sendMail(systemMailFrom, debugEmailTo, "", "EXCEPTION: Debug Information in Sending Report Script", debug);
}


// ======================================================================
//
//					Internal Function
//
// ======================================================================

function isEmpty(pVariable) {
	if (pVariable === undefined || pVariable == null || pVariable == "" || 0 === pVariable.length) {
		return true;
	} else {
		return false;
	}
}

function getParentByCapId(itemCap) 
	{
	// returns the capId object of the parent.  Assumes only one parent!
	//
	getCapResult = aa.cap.getProjectParents(itemCap,1);
	if (getCapResult.getSuccess())
		{
		parentArray = getCapResult.getOutput();
		if (parentArray.length)
			return parentArray[0].getCapID();
		else
			{
			logDebug( "**WARNING: GetParent found no project parent for this application");
			return false;
			}
		}
	else
		{ 
		logDebug( "**WARNING: getting project parents:  " + getCapResult.getErrorMessage());
		return false;
		}
	} 
	
function updateAltIDAmend(pCapId){
		
		var itemCapIDString = pCapId.getCustomID();

		var updateResult = false;
		

		
		var licCapId = getParentByCapId(pCapId);

		if (!licCapId && AInfo['License Number'] != null){
				licCapId = aa.cap.getCapID(AInfo['License Number']).getOutput();
		}

		if (licCapId){
			var newAltID = generateAltID(pCapId,licCapId)
			logDebug("Updating AltId for " + itemCapIDString + " to " + newAltID);
			
			updateResult = updateAltID(newAltID,pCapId);
		}
		else{
			logDebug("(updateAltID) WARNING : Unable to update AltId for " + pCapId);
		}

	return updateResult;

}

function lookup(stdChoice,stdValue) 
	{
	var strControl;
	var bizDomScriptResult = aa.bizDomain.getBizDomainByValue(stdChoice,stdValue);
	
   	if (bizDomScriptResult.getSuccess())
   		{
		var bizDomScriptObj = bizDomScriptResult.getOutput();
		strControl = "" + bizDomScriptObj.getDescription(); // had to do this or it bombs.  who knows why?
		logDebug("lookup(" + stdChoice + "," + stdValue + ") = " + strControl);
		}
	else
		{
		logDebug("lookup(" + stdChoice + "," + stdValue + ") does not exist");
		}
	return strControl;
	}

function handleEnvParamters() {
	if(servProvCode == null) servProvCode = "";	
	if(capId == null) capId = "";
	if(errorEmailTo == null) errorEmailTo = "";
	if(debugEmailTo == null) debugEmailTo = "";
	if(systemMailFrom == null) systemMailFrom = "";
}

function logDebug(dstr) {
	debug += dstr + br;	
}

function logError(dstr) {
	error += dstr + br;
	logDebug(dstr);
}

function printEnv() {
    //Log All Environmental Variables as  globals
    var params = aa.env.getParamValues();
    var keys =  params.keys();
    var key = null;
    while(keys.hasMoreElements())
    {
     key = keys.nextElement();
     eval("var " + key + " = aa.env.getValue(\"" + key + "\");");
     logDebug(key + " = " + aa.env.getValue(key));
    }
}

function convertStringToHashMap(theString) {
    var retObj = aa.util.newHashMap();
    theString = theString.replace(/^\{|\}$/g,'').split(',');
    for(var i=0,cur,pair;cur=theString[i];i++){
        pair = cur.split('=');
        var key = pair[0].trim().toString()
        if (pair[1]) var val = pair[1].toString(); else val = "";
        retObj.put(key,val);
    }
    return retObj;
}

function convertStringToHashTable(theString) {
    var retObj = aa.util.newHashtable();
    theString = theString.replace(/^\{|\}$/g,'').split(',');
    for(var i=0,cur,pair;cur=theString[i];i++){
        pair = cur.split('=');
        var key = pair[0].trim().toString()
        if (pair[1]) var val = pair[1].toString(); else val = "";
        retObj.put(key,val);
    }
    return retObj;
}

function matches(eVal,argList) {
   for (var i=1; i<arguments.length;i++)
   	if (arguments[i] == eVal)
   		return true;

}

function asyncDebug(dstr) {
	aa.debug(aa.getServiceProviderCode() + " : " + myUserId + " : " + capId1 + "-" + capId2 + "-" +capId3, dstr);
	debug+=dstr;
}

function wait(ms){
   var start = new Date().getTime();
   var end = start;
   while(end < start + ms) {
     end = new Date().getTime();
  }
}