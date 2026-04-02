/*------------------------------------------------------------------------------------------------------/
Program: KF Permit Expiration Update
Client:  LA Sanitation
Version 1.0 - Base Version. 
ID-118: Batch Permit Expiration
Criteria:
	1. If permit year is before current fiscal year, set to Expiration Status to "Expired"
	2. Otherwise do nothing
	3. Permit year based on 2 digit year in Alt Id
Action:
	1. Update Expiration Status.
Updates:
	02/25/2018, ghess: created.
	11/27/2019, kfung: this is based on BATCH_PERMIT_EXPIRATION_UPDATE. Its use is temporary until
	    the same changes appear in that script. Here, expiration status is not changed for current
		permits (not to set to "Active").
 ------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
|
| START: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
var emailText = "";
var debugText = "";
var showDebug = false;  
var showMessage = false;
var message = "";
var maxSeconds = 60 * 60;
var br = "<br>";
/*------------------------------------------------------------------------------------------------------/
|
| END: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
sysDate = aa.date.getCurrentDate();
batchJobResult = aa.batchJob.getJobID()
batchJobName = "" + aa.env.getValue("BatchJobName");
//wfObjArray = null;
eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getScriptText("INCLUDES_BATCH"));
eval(getMasterScriptText("INCLUDES_CUSTOM"));
override = "function logDebug(dstr){ if(showDebug) { aa.print(dstr); emailText+= dstr + \"<br>\"; } }";
eval(override);
function getScriptText(vScriptName){
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(),vScriptName,"ADMIN");
	return emseScript.getScriptText() + "";
}
function getMasterScriptText(vScriptName) {
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
	return emseScript.getScriptText() + "";
}
showDebug = true;
batchJobID = 0;
if (batchJobResult.getSuccess()){	
	batchJobID = batchJobResult.getOutput();
	logDebug("Batch Job " + batchJobName + " Job ID is " + batchJobID);
}else{
	logDebug("Batch job ID not found " + batchJobResult.getErrorMessage());
}

/*----------------------------------------------------------------------------------------------------/
|
| Start: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
/* test parameters 
aa.env.setValue("paramStdChoice","Batch_AB939_Permit_Expiration_Update");
*/
/**********
aa.env.setValue("Omit_Record_Statuses", "Closed,Reports Due");
aa.env.setValue("Record_Type", "Sanitation/AB939/Permit/NA"); //"Sanitation/* /* /Permit"
aa.env.setValue("emailAddress", "ghess@accela.com"); //FranchiseNoReply@lacity.org
aa.env.setValue("sysFromEmail", "FranchiseNoReply@lacity.org");
aa.env.setValue("testDate", "07/30/2017");
************/
var appType = getJobParam("Record_Type"); 			//ok
var omitAppStatus = getJobParam("Omit_Record_Statuses");	//ok 
var emailAddress = getJobParam("emailAddress");                    // email to send report
var sysFromEmail = getJobParam("sysFromEmail");	//ok
var todaysDate = getJobParam("testDate")

/*----------------------------------------------------------------------------------------------------/
|
| End: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
// Date Calculations
	var currDate = new Date();
	if (todaysDate != null && todaysDate != "" && todaysDate != "null") {
		var todaysDateArray = todaysDate.split("/");
		currDate.setMonth(todaysDateArray[0]-1);
		currDate.setDate(todaysDateArray[1]);
		currDate.setYear(todaysDateArray[2]);
	}

	var currDateMonth = parseInt(currDate.getMonth())+1;
	var currDateYear = parseInt(currDate.getYear())+1900;
	
	logDebug("Current Date for processing: " + currDate.toString());
	//aa.print("Month = " + currDateMonth);
	//aa.print("Year = " + currDateYear);

	// determine fiscal year
	var fiscalYear = currDateYear
	if (currDateMonth>6 && currDateMonth<=12) {
		fiscalYear++;
	} 
	logDebug("Fiscal Year: " + fiscalYear);
	activeFiscalYear = fiscalYear;
	
	var activeRenYear = activeFiscalYear.toString();
	var activeRenYear = parseInt(activeRenYear.substr(2, activeRenYear.length));

var startDate = new Date();
var startJSDate = new Date();
startJSDate.setHours(0,0,0,0);
var timeExpired = false;
var useAppSpecificGroupName = false;
var startTime = startDate.getTime();                    // Start timer
var currentUserID = "ADMIN";
var systemUserObj = aa.person.getUser("ADMIN").getOutput();
var appTypeString = appType.toString();
var appTypeArray = appTypeString.split("/");
/*------------------------------------------------------------------------------------------------------/
| <===========Main=Loop================>
|
/-----------------------------------------------------------------------------------------------------*/
logDebug("Start of Job");

sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "");

	mainProcess();

	logDebug("End of Job: Elapsed Time : " + elapsed() + " Seconds");
	if (emailAddress.length)
		aa.sendMail(sysFromEmail, emailAddress, "", batchJobName + " Results", emailText);
	if (showDebug) {
		aa.eventLog.createEventLog("DEBUG", "Batch Process", batchJobName, aa.date.getCurrentDate(), aa.date.getCurrentDate(),"", emailText 
	,batchJobID);
	}
//}else
//	logDebug("Not the correct day of the month (" +dayOfMonth+"). Ending process");
//aa.print(emailText);
/*------------------------------------------------------------------------------------------------------/
| <===========END=Main=Loop================>
/-----------------------------------------------------------------------------------------------------*/
function mainProcess() {
try{
	//var capFilterType = 0;
	//var capFilterStatus = 0;
	//var setNotCreated = true;
	//var flagUpdateAltId = false; // for testing
    //var caseMgrEmails = new Array();
	
	var capCount = 0;
	var capExpiredCount = 0;
	var capActiveCount = 0;
	var altRenYear = "";

	// get permit array by record type
	aa.print("appTypeArray[0] = " + appTypeArray[0]);
	aa.print("appTypeArray[1] = " + appTypeArray[1]);
	aa.print("appTypeArray[2] = " + appTypeArray[2]);
	aa.print("appTypeArray[3] = " + appTypeArray[3]);
	
	var capModel = aa.cap.getCapModel().getOutput();
	// Specify the record type to query
	capTypeModel = capModel.getCapType();
	capTypeModel.setGroup(appTypeArray[0]);
	capTypeModel.setType(appTypeArray[1]);
	capTypeModel.setSubType(appTypeArray[2]);
	capTypeModel.setCategory(appTypeArray[3]);
	capModel.setCapType(capTypeModel);
 
	  // Specify the application status to query
	 //capModel.setCapStatus((""+recStatusList[s]).trim());
	 // query a list of records based on the above criteria
	 capResult = aa.cap.getCapIDListByCapModel(capModel);
	 if (!capResult.getSuccess()) {
	  //logDebug("Error: Getting records, for record Status '"+recStatusList[s].trim()+"' reason is: " + capResult.getErrorMessage());
	  logDebug("Error: Getting records, reason is: " + capResult.getErrorMessage()); return false ;
	 }

	 var myCaps = capResult.getOutput();
		
		logDebug("Found " + myCaps.length + " records to process");
		for (myCapsXX in myCaps) {
			if (elapsed() > maxSeconds) { // only continue if time hasn't expired
				logDebug("WARNING","A script timeout has caused partial completion of this process.  Please re-run.  " + elapsed() + " seconds elapsed, " + maxSeconds + " allowed.") ;
				timeExpired = true ;
				break; 
			}
			var thisCapId = myCaps[myCapsXX].getCapID();
			capId = getCapIdByIDs(thisCapId.getID1(), thisCapId.getID2(), thisCapId.getID3()); 
			if (!capId) {
				logDebug("Could not get Cap ID");
				continue;
			}
			altId = capId.getCustomID();
			//cap = aa.cap.getCap(capId).getOutput();
			var capResult = aa.cap.getCap(capId);
			if (!capResult.getSuccess())
				{logDebug("**WARNING: error getting cap : " + capResult.getErrorMessage()) ; break }
			var cap = capResult.getOutput();
			
			var appTypeString = cap.getCapType().toString();
			var capStatus = cap.getCapStatus();
			logDebug("-----Processing record " + altId + ", Rec Status: " + capStatus);
			//if(exists(appTypeString, appTypeArray) && !IsStrInArry(capStatus, omitAppStatus.split(','))){
			if(!IsStrInArry(capStatus, omitAppStatus.split(','))){
			
				//logDebug("Found Permit Record = " + altId);
				altRenYear = altId.toString();
				//aa.print("REN = " + altRenYear.substr(altRenYear.length()-5, 3));
				if (altRenYear.substr(altRenYear.length()-5, 3) == "REN") {
					altRenYear = altRenYear.substr(altRenYear.length()-2, 2);
					//aa.print("Permit Ren Year = " + altRenYear);

					//if ren year < current fiscal year, set to expiration status to "Expired", else set to "Active"
					if (!(altRenYear >= 0 && altRenYear <= 99)) {
						logDebug("Error: no year extension found on permit id");
					} else {
						if (altRenYear < activeRenYear) {
							//aa.print("Set Permit to Expired");
							try{
								licEditExpInfo("Expired", null);
								capExpiredCount++;
							}catch(err){
								logDebug("Skipping. Record does not have an expiration code");
							}
						} else {
							//aa.print("Set Permit to Active");
							/*/// try{
								licEditExpInfo("Active", null);
								capActiveCount++;
							}catch(err){
								logDebug("Skipping. Record does not have an expiration code");
							}*/
						}
					}
			
				}
			}

			capCount++;
		}
	
	//logDebug("Total CAPS qualified : " + myCaps.length);
	logDebug("");
	logDebug("Total CAPS processed: " + capCount);
	logDebug("Total CAPS Expired: " + capExpiredCount);
	///logDebug("Total CAPS Active: " + capActiveCount);
	
}catch(err){
	logDebug("An error occurred in " +batchJobName + ": " + err.message);
	logDebug(err.stack);
}}


	 
/*------------------------------------------------------------------------------------------------------/
| <===========Internal Functions and Classes (Used by this script)
/------------------------------------------------------------------------------------------------------*/
function getCapIdByIDs(s_id1, s_id2, s_id3)  {
	 var s_capResult = aa.cap.getCapID(s_id1, s_id2, s_id3);
 if(s_capResult.getSuccess()){
			 return s_capResult.getOutput();
 }else{
	return null;
 }
}

function IsStrInArry(eVal, argArr) {
		for (x in argArr) {
			if (eVal == argArr[x]) {
				return true;
			}
		}
		return false;
}

function getJobParam(pParamName){ //gets parameter value and logs message showing param value
try{
	var ret;
	if (aa.env.getValue("paramStdChoice") != "") {
		var b = aa.bizDomain.getBizDomainByValue(aa.env.getValue("paramStdChoice"),pParamName);
		if (b.getSuccess()) {
			ret = b.getOutput().getDescription();
		}	
		ret = ret ? "" + ret : "";   // convert to String
		logDebug("Parameter (from std choice " + aa.env.getValue("paramStdChoice") + ") : " + pParamName + " = " + ret);
	}else {
		ret = "" + aa.env.getValue(pParamName);
		logDebug("Parameter (from batch job) : " + pParamName + " = " + ret);
	}
	return ret;
}catch (err){
	logDebug("An error occurred in getJobParam: " + err.message);
	logDebug(err.stack);

}}