/*------------------------------------------------------------------------------------------------------/
| Program : GENERATEALTIDASYNC.js
| Event   : GENERATEALTIDASYNC
|
| Usage   : Run report and send async.
|
| Client  : N/A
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
var capId = aa.env.getValue("CapID");
var reportUser = aa.env.getValue("ReportUser"); 			// AA User
var errorEmailTo = aa.env.getValue("ErrorEmailTo");			// To Email Address handle Error Message
var debugEmailTo = aa.env.getValue("DebugEmailTo");			// To Email Address handle Debug Message
var waitTime = aa.env.getValue("WaitTime");
var systemMailFrom = aa.env.getValue("SystemMailFrom");

if(matches(waitTime,null,undefined,"")) waitTime = 10000;
else waitTime = parseInt(waitTime);

var acaURL = lookup("ACA_CONFIGS","ACA_SITE");
acaURL = acaURL.substr(8,acaURL.toUpperCase().indexOf("/ADMIN"));



var debug = "";
var error = "";
var br = "<BR/>";
var useAppSpecificGroupName = false;

//

logDebug("Starting async script. Waiting " + waitTime + " milliseconds to execute...");
wait(waitTime);  //7 seconds in milliseconds
logDebug("Done waiting, it's been: " + waitTime + "milliseconds");

// ********************************************************************
printEnv();
// ***********************************************************************
handleEnvParamters();

try{
	var success = updateAltIDAsync(capId);

	if(errorEmailTo != null && errorEmailTo != "" && success == false) {
		aa.sendMail(systemMailFrom, errorEmailTo, "", "Errors occurs in Sending Report Script", error);
	}

	if(debugEmailTo != null && debugEmailTo != "") {
		aa.sendMail(systemMailFrom, debugEmailTo, "", "Debug Information in Sending Report Script", debug);
	}
}
catch(err){
	logDebug("(RUNREPORTANDSENDASYNC) A JavaScript Error occured: " + err.message + " at line " + err.lineNumber + " stack: "+ err.stack);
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
/**
 * Unified genrate altID for license issuance, renewals, and amendments .
 *
 * @requires jsDateToMMDDYYYY(pJavaScriptDate)
 *           dateAddMonths(pDate, pMonths)
 *           dateAdd(td, amt)
 *
 * @example generateAltID(CapIDModel, CapIDModel)
 *
 * @memberof INCLUDES_CUSTOM
 *
 * @param {CapIDModel}
 *            pCapId The capId object of the record we are using to generate a license number.
 *
 * @param {CapIDModel}
 *            pLicCapId The license capId or String of the license if this is a renewal or amendment record
 *
 * @return The new altId to be used.
 *
 * @note This function does not actually set the altId. Setting the
 *       altId is to be performed by the caller if desired using the updateAltID function.
 */

function generateAltID(pCapId,pLicCapId) {
	var thisCap = aa.cap.getCap(pCapId).getOutput();
	var thisCapType = thisCap.getCapType();
	var thisTypeArray = thisCapType.toString().split("/");
   	var thisCustomID = pCapId.getCustomID();
	var vRemSeq;
	var vLicenseNum;
	var newAltID;

  try {
  	//var yearNumber = thisCustomID.match(/\d+/)[0] // Find the index of the first number capId String
  	//var numIndex = thisCustomID.indexOf(yearNumber);
  	var vLicenseNum = thisCustomID.substring(0,10); // Grab the first 10 digits
  	var nLength = String(thisCustomID).length;
  	var vRemSeq = thisCustomID.substring(10,nLength);

  	if(!isEmpty(pLicCapId)){
  		if (typeof(pLicCapId) == "string")
  			vLicCapId = aa.cap.getCapID(pLicCapId).getOutput();   // Cap ID to check
  		else
  			vLicCapId = pLicCapId;

  		newAltID = String(vLicCapId.getCustomID() + vRemSeq);
  	}
  	else{
  		newAltID = vLicenseNum;
  	}

  	logDebug("(generateAltID) newAltID = " + newAltID);

      return newAltID;
  }
  catch(err) {
    logDebug("**WARN (generateAltID) error generating new Alt ID: " + err)
  }
  return thisCustomID
}

function updateAltID(newAltId) {
  itemCap = (arguments.length == 2) ? itemCap = arguments[1] : itemCap = capId
  updateResult = aa.cap.updateCapAltID(itemCap, newAltId)

  if (!updateResult.getSuccess()) {
    logDebug("WARNING: the altId was NOT updated to: " + newAltId + ", record ID still " + itemCap.getCustomID() + ": " + updateResult.getErrorMessage())
    return false;
  }
  else {
    logDebug("Successfully changed the altId from: " + itemCap.getCustomID() + " to: " + newAltId)
	return true;
  }

}

function updateAltIDAsync(pCapId){

		logDebug("(updateAltIDAsync) Updating AltId:");

		var updateResult = false;

		var licCapId = getParentByCapId(pCapId);

		licNumber = ""+getAppSpecific('License Number', pCapId)

		if (!licCapId && !matches(licNumber, "null", "")){
				licCapId = aa.cap.getCapID(licNumber).getOutput();
		}

		if (licCapId){
      licCapId = refreshCapIdObj(licCapId)
			var newAltID = generateAltID(pCapId,licCapId)
			logDebug("Updating AltId for " + licCapId.getCustomID() + " to " + newAltID);

			updateResult = updateAltID(newAltID,pCapId);
		}
		else{
			logDebug("WARNING Unable to update AltId for " + pCapId);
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

function refreshCapIdObj(thisCap) {
  if (typeof thisCap == "object") {
    try {
      updatedCap = aa.cap.getCapID(thisCap.getID1(),thisCap.getID2(),thisCap.getID3()).getOutput();
      return updatedCap
    }
    catch (errr) {
      logDebug("**WARN (refreshCapIdObj) refresh failed: " +errr.message)
    }
  }
  return thisCap
}


function getAppSpecific(itemName)  // optional: itemCap
{
	var updated = false;
	var i=0;
	var itemCap = capId;
	if (arguments.length == 2) itemCap = arguments[1]; // use cap ID specified in args
   	
	if (useAppSpecificGroupName)
	{
		if (itemName.indexOf(".") < 0)
			{ logDebug("**WARNING: editAppSpecific requires group name prefix when useAppSpecificGroupName is true") ; return false }
		
		
		var itemGroup = itemName.substr(0,itemName.indexOf("."));
		var itemName = itemName.substr(itemName.indexOf(".")+1);
	}
	
    var appSpecInfoResult = aa.appSpecificInfo.getByCapID(itemCap);
	if (appSpecInfoResult.getSuccess())
 	{
		var appspecObj = appSpecInfoResult.getOutput();
		
		if (itemName != "")
		{
			for (i in appspecObj)
				if( appspecObj[i].getCheckboxDesc() == itemName && (!useAppSpecificGroupName || appspecObj[i].getCheckboxType() == itemGroup) )
				{
					return appspecObj[i].getChecklistComment();
					break;
				}
		} // item name blank
	} 
	else
		{ logDebug( "**ERROR: getting app specific info for Cap : " + appSpecInfoResult.getErrorMessage()) }
}