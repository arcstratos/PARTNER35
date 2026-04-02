/*------------------------------------------------------------------------------------------------------/
| Program : ACA Page Flow Template.js
| Event   : ACA Page Flow Template
|
| Usage   : Master Script by Accela.  See accompanying documentation and release notes.
|
| Client  : N/A
| Action# : N/A
|
| Notes   :ACA_ONLOAD_AB939_REPORTING
|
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
var useAppSpecificGroupName = false; // Use Group name when populating App Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task Specific Info Values
var cancel = false;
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

eval(getScriptText("INCLUDES_CUSTOM"));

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


// page flow custom code begin

try {
	var cap = aa.env.getValue("CapModel");
	var capId = cap.getCapID();
	//var parentId = cap.getParentCapID();
	var parentId = getParent(capId);
	//aa.print("parentId = " + parentId);
	if(parentId!=null&& parentId){
		var parCap = aa.cap.getCap(parentId).getOutput();
		var appName = parCap.getSpecialText();
		cap.setSpecialText(appName);
		var result = aa.cap.editCapByPK(cap);
		if(!result.getSuccess()){
			logDebug("Error updating app name: " + result.getErrorMessage());
		}
		copyPeople(parentId, capId);
		aa.cap.copyCapDetailInfo(parentId, capId);
		aa.cap.copyCapWorkDesInfo(parentId, capId);
		var amendCapModel = aa.cap.getCapViewBySingle4ACA(capId);
		amendCapModel.getCapType().setSpecInfoCode(cap.getCapType().getSpecInfoCode());
		aa.env.setValue("CapModel", amendCapModel);
		//aa.env.setValue("CAP_MODEL_INITED", "TRUE");    		
		var begDate = false;
		var endDate = false;
		var toDay = aa.date.getCurrentDate();
		var currMonth = ""+toDay.getMonth()-1;
		var sysDate = aa.date.getCurrentDate();
		var currYear = "" + sysDate.getYear().toString().substring(2,4);
		var pastYear = currYear-1;
		if(currMonth=="1"){
			var pastMonth = "12";
		}else{
			var pastMonth = currMonth--;
			if(pastMonth<10) pastMonth="0"+pastMonth;
		}

		if(matches(currMonth,1,2,3)){
			begDate = "10/01/"+pastYear;
			endDate = "12/31/"+pastYear;
		} 
		if(matches(currMonth,4,5,6)) {
			begDate = "01/01/"+currYear;
			endDate = "03/31/"+currYear;
		}
		if(matches(currMonth,7,8,9)){
			begDate = "04/01/"+currYear;
			endDate = "06/30/"+currYear;
		} 
		if(matches(currMonth,10,11,12)) {
			begDate = "07/1/"+currYear;
			endDate = "09/30/"+currYear;
		} 
	
		logDebug("begDate: " + begDate);
		logDebug("endDate: " + endDate);
		//var AInfo = [];
		//loadAppSpecific(AInfo);
		//editAppSpecific("Begin Date Range of Report", begDate);
		//editAppSpecific("End Date Range of Report", endDate);
		editAppSpecific4ACA("Begin Date Range of Report", begDate);
		editAppSpecific4ACA("End Date Range of Report", endDate);
	}
} catch (err) {
	handleError(err, "ACA_ONLOAD_AB939_REPORTING");
}

function copyPeople(srcCapId, targetCapId){
try{
  //1. Get people with source CAPID.
  var capPeoples = getPeople(srcCapId);
  logDebug("Source Cap ID:" + srcCapId);
  if (capPeoples == null || capPeoples.length == 0){
    logDebug("Didn't get the source peoples!");
    return false;
  }
  //2. Get people with target CAPID.
  var targetPeople = getPeople(targetCapId);
  //3. Check to see which people is matched in both source and target.
  for (loopk in capPeoples){
    sourcePeopleModel = capPeoples[loopk];
    //3.1 Set target CAPID to source people.
    sourcePeopleModel.getCapContactModel().setCapID(targetCapId);
    targetPeopleModel = null;
    //3.2 Check to see if sourcePeople exist.
    if (targetPeople != null && targetPeople.length > 0){
      for (loop2 in targetPeople){
        if (isMatchPeople(sourcePeopleModel, targetPeople[loop2])){
          targetPeopleModel = targetPeople[loop2];
          break;
        }
      }
    }else{
		logDebug("Target contacts found.");
	}
    //3.3 It is a matched people model.
    if (targetPeopleModel != null){
		logDebug("Matched person found.");
		//3.3.1 Copy information from source to target.
		aa.people.copyCapContactModel(sourcePeopleModel.getCapContactModel(), 
		targetPeopleModel.getCapContactModel());
		//3.3.2 Edit People with source People information. 
		aa.people.editCapContactWithAttribute(targetPeopleModel.getCapContactModel());
    }else{
    //3.4 It is new People model.
	//3.4.1 Create new people.
		logDebug("Creating new people.");
		aa.people.createCapContactWithAttribute(sourcePeopleModel.getCapContactModel());
    }
  }
} catch (err) {
	handleError(err, "copyPeople");
}}

function isMatchPeople(capContactScriptModel, capContactScriptModel2){
try{
  if (capContactScriptModel == null || capContactScriptModel2 == null){
    return false;
  }
  var contactType1 = capContactScriptModel.getCapContactModel().getPeople().getContactType();
  var contactType2 = capContactScriptModel2.getCapContactModel().getPeople().getContactType();
  var firstName1 = capContactScriptModel.getCapContactModel().getPeople().getFirstName();
  var firstName2 = capContactScriptModel2.getCapContactModel().getPeople().getFirstName();
  var lastName1 = capContactScriptModel.getCapContactModel().getPeople().getLastName();
  var lastName2 = capContactScriptModel2.getCapContactModel().getPeople().getLastName();
  var fullName1 = capContactScriptModel.getCapContactModel().getPeople().getFullName();
  var fullName2 = capContactScriptModel2.getCapContactModel().getPeople().getFullName();
  if ((contactType1 == null && contactType2 != null) 
    || (contactType1 != null && contactType2 == null)){
    return false;
  }
  if (contactType1 != null && !contactType1.equals(contactType2)){
    return false;
  }
  if ((firstName1 == null && firstName2 != null) 
    || (firstName1 != null && firstName2 == null)){
    return false;
  }
  if (firstName1 != null && !firstName1.equals(firstName2)){
    return false;
  }
  if ((lastName1 == null && lastName2 != null) 
    || (lastName1 != null && lastName2 == null)){
    return false;
  }
  if (lastName1 != null && !lastName1.equals(lastName2)){
    return false;
  }
  if ((fullName1 == null && fullName2 != null) 
    || (fullName1 != null && fullName2 == null)){
    return false;
  }
  if (fullName1 != null && !fullName1.equals(fullName2)){
    return false;
  }
  return  true;
} catch (err) {
	handleError(err, "isMatchPeople");
}}

function getPeople(capId){
try{
  capPeopleArr = null;
  var s_result = aa.people.getCapContactByCapID(capId);
  if(s_result.getSuccess())
  {
    capPeopleArr = s_result.getOutput();
    if (capPeopleArr == null || capPeopleArr.length == 0)
    {
      logDebug("WARNING: no People on this CAP:" + capId);
      capPeopleArr = null;
    }
  }
  else
  {
    logDebug("ERROR: Failed to People: " + s_result.getErrorMessage());
    capPeopleArr = null;  
  }
  return capPeopleArr;
} catch (err) {
	handleError(err, "getPeople");
}}

// page flow custom code end


if (debug.indexOf("**ERROR") > 0) {
	aa.env.setValue("ErrorCode", "1");
	aa.env.setValue("ErrorMessage", debug);
} else {
	if (cancel) {
		aa.env.setValue("ErrorCode", "-2");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	} else {
		aa.env.setValue("ErrorCode", "0");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	}
}
