/*------------------------------------------------------------------------------------------------------/
Program: Permit Monitoring
Client:  LA Sanitation
Version 1.0 - Base Version. 
ID-12: Batch: Report Record - AB939 Permit Monitoring
Criteria:
	1. Expiration code status is "Active"
	2. Record status is not "Closed"
Action:
	1. Send notification "QUARTERLY REPORTS DUE".
	If the contact does not have an email, add the record to the set "REPORTS DUE MMDDCCYY" and 
	email the person assigned to the "Monitoring" task.
	2. Set record status to "Reports Due"
	3. Set the task "Monitoring" to a status of "Reporting Notice Sent" for records where the contact 
	being emailed has an email address.
	4. Set the custom field subgroup "Reporting Period", field "Active Reporting Period" to be the month prior "MM-CCYY".
Updates:
	03/08/2018, ghess: reporting alt id generation modified. See function updateReportChildAltID().
	04/06/2018, ghess: Seem to be brace mismatch. Tests ok now.
	04/06/2018, ghess: commented out criteria to check month (1,4,7,10)
	04/26/2018, ghess: modified omitAppStatus to accept multiple statuses, organized up parameters
	05/01/2018, ghess: changed currYear from 2 to 4 chars (YYYY) for updating ASI
	05/03/2018, ghess: added function updateReportingRecId(), need to keep in sync with INCLUDES_CUSTOM
	03/08/2019, ghess: added check for duplicates, commented out channel lookup (Script Tracker 119)
	11/06/2019, ghess: modify to create temp record for intake in ACA, added update to ASI "Parent Id"
	11/18/2019, ghess: reinstated call to updateReportChildAltID() with "-tmp" extension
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
wfObjArray = null;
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
aa.env.setValue("paramStdChoice","Batch_AB939_Permit_Monitoring");
*/
/***************************************************************
aa.env.setValue("Custom_Field_Name", "");
aa.env.setValue("Email_Template_Quarterly", "QUARTERLY REPORT DUE");
aa.env.setValue("emailAddress", "ghess@accela.com"); //FranchiseNoReply@lacity.org
aa.env.setValue("Expiration_Status", "Active");
//aa.env.setValue("Field_Reporting_Frequency", "");
//aa.env.setValue("Field_Reporting_Period", "");
aa.env.setValue("lookAheadDays", "0");
aa.env.setValue("New_Record_Status", "Reports Due");
aa.env.setValue("Omit_Record_Status", "Closed,Reports Due"); //"Closed,Reports Due"
//aa.env.setValue("Record_Status", "About To Expire");
aa.env.setValue("Record_Types", "Sanitation/AB939/Permit/NA"); //"Sanitation/* /* /Permit"
aa.env.setValue("Report_Set_Name", "AB939_Monitoring");
aa.env.setValue("Report_Set_Type", "PERMIT_MONITORING");
aa.env.setValue("RunDays", "11/18"); //set to today for testing
aa.env.setValue("sendEmailToContactTypes_Quarterly", "Main Contact,Hauler,Business President");
aa.env.setValue("sysFromEmail", "FranchiseNoReply@lacity.org");
aa.env.setValue("Task_Name", "Permit Status");
aa.env.setValue("Task_Status", "Reporting Notice Sent");
//aa.env.setValue("daySpan", "1");
//aa.env.setValue("Day_Of_Month", "18");
****************************************************************/
//var paramStdChoice = getJobParam("paramStdChoice")  // use this standard choice for parameters instead of batch jobs
//var asiField = getJobParam("Custom_Field_Name");      // commented out             
var dayOfMonth = getJobParam("Day_Of_Month");		//used, not in list 
var emailTemplate_Qtrly = getJobParam("Email_Template_Quarterly");	//ok
var emailAddress = getJobParam("emailAddress");                    // email to send report
var expCodeStatus = getJobParam("Expiration_Status");	//ok
//var asiRptgFreq = getJobParam("Field_Reporting_Frequency"); //blank
//var asiRptgPeriod = getJobParam("Field_Reporting_Period"); 	//blank
var lookAheadDays = getJobParam("lookAheadDays");	//ok
var newAppStatus = getJobParam("New_Record_Status");	//ok
var omitAppStatus = getJobParam("Omit_Record_Status");	//ok 
//var recdStatus = getJobParam("Record_Status");        //not in list  
var appTypes = getJobParam("Record_Types"); 			//ok
var setPrefix = getJobParam("Report_Set_Name");	//ok
var setType = getJobParam("Report_Set_Type");	//ok
var runDayStr = getJobParam("RunDays");		//multiple ie.e 01/01
var sendEmailToContactTypes_Qtrly = getJobParam("sendEmailToContactTypes_Quarterly"); //Main Contact
var sysFromEmail = getJobParam("sysFromEmail");	//ok
var taskName = getJobParam("Task_Name");              //ok     
var taskStatus = getJobParam("Task_Status");          //ok     

/*----------------------------------------------------------------------------------------------------/
|
| End: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
var startDate = new Date();
var currMonth = startDate.getMonth()+1; 
var currYear = parseInt(startDate.getYear())+1900;
dStr = dateFormatted(currMonth, sysDate.getDayOfMonth(), currYear, "YYYY-MM-DD");
setName = setPrefix + " " + (dStr.replace('-', '')).replace('-', '');
logDebug(setName);
var pastMonth = 0;
if(currMonth==1) {
	pastMonth=12;
}else{
	pastMonth=currMonth-1;
}
var pastYear = currYear;
if(currMonth==1) {
	pastYear--;
}
logDebug("startDate: " + startDate);
logDebug("currMonth: " + currMonth);
logDebug("pastMonth: " + pastMonth);
logDebug("pastYear: " + pastYear);

var startJSDate = new Date();
startJSDate.setHours(0,0,0,0);
var timeExpired = false;
var useAppSpecificGroupName = false;
var startTime = startDate.getTime();                    // Start timer
var currentUserID = "ADMIN";
var systemUserObj = aa.person.getUser("ADMIN").getOutput();
var appTypeString = appTypes.toString();
var appTypeArray = appTypeString.split("|");
/*------------------------------------------------------------------------------------------------------/
| <===========Main=Loop================>
|
/-----------------------------------------------------------------------------------------------------*/
logDebug("Start of Job");

sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "");
runMonthDay = sysDateMMDDYYYY.substring(0,5);
logDebug("Run day = " + runMonthDay);
if(IsStrInArry(runMonthDay, runDayStr.split(','))){	
	mainProcess();
	logDebug("End of Job: Elapsed Time : " + elapsed() + " Seconds");
	if (emailAddress.length)
		aa.sendMail(sysFromEmail, emailAddress, "", batchJobName + " Results", emailText);
	if (showDebug) {
		aa.eventLog.createEventLog("DEBUG", "Batch Process", batchJobName, aa.date.getCurrentDate(), aa.date.getCurrentDate(),"", emailText 
	,batchJobID);
	}
}else
	logDebug("Not the correct day of the month (" +dayOfMonth+"). Ending process");
//aa.print(emailText);
/*------------------------------------------------------------------------------------------------------/
| <===========END=Main=Loop================>
/-----------------------------------------------------------------------------------------------------*/
function mainProcess() {
try{
	var capFilterType = 0;
	var capFilterStatus = 0;
	var capPermitExp = 0;
	var capCount = 0;
	var setNotCreated = true;
	//var flagUpdateAltId = false; // for testing
    var caseMgrEmails = new Array();
	sysDate = aa.date.getCurrentDate();
	logDebug("expCodeStatus: " + expCodeStatus);
	capResult = aa.expiration.getLicensesByStatus(expCodeStatus);
	if (capResult.getSuccess()) {
		myCaps = capResult.getOutput();
	}
	else { 
		logDebug("Error: Getting records, reason is: " + capResult.getErrorMessage());
		return false;
	} 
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
		logDebug("-----Processing record " + altId);
		cap = aa.cap.getCap(capId).getOutput();
		var appTypeString = cap.getCapType().toString();
		var capStatus = cap.getCapStatus();
		//logDebug("Record " + altId + " Status: " + capStatus);
		//if(exists(appTypeString, appTypeArray) && capStatus!=omitAppStatus)
		if(exists(appTypeString, appTypeArray) && !IsStrInArry(capStatus, omitAppStatus.split(','))){
			//if (matches(sysDate.getMonth(),1,4,7,10)){ //removed per Ken 4/6/2018
				updateAppStatus(newAppStatus, "Updated via " +batchJobName);
				AInfo = [];
				loadAppSpecific(AInfo); 
				//editAppSpecific(asiField, pastMonth+"-"+pastYear); //3/5/2018, ghess: commented out, no longer needed.

				logDebug("Creating child reporting record");
				//repChildID = createChild("Sanitation", "AB939", "Reporting", "NA", cap.getSpecialText());
				var capTypeStr = "Sanitation/AB939/Reporting/NA";
				repChildID = createTempRecordLocal(capTypeStr,"ALL",capId);
				logDebug("New child reporting record is "+ repChildID + ", AltId = " + repChildID.getCustomID());
				// Set Parent ID
				editAppSpecific("Parent Id",altId,repChildID);
				//updateReportChildAltID(capId, repChildID);

				/**********************************/
				//create alt id
				var newAltId = updateReportingRecId(capId);
				newAltId= newAltId + "-tmp";
				var updResult = aa.cap.updateCapAltID(repChildID, newAltId);
				if(updResult.getSuccess()){
					logDebug("Alt ID updated to " + newAltId);
				}else{
					logDebug("Error updating AltID (" + newAltId + "): " +updResult.getErrorMessage());
				}
				/*************************************/

				var toDay = aa.date.getCurrentDate();
				var currMonth = ""+toDay.getMonth();				
				var currYear = "" + sysDate.getYear().toString().substring(0,4);
				var pastYear = currYear-1;
				if(currMonth=="1"){
					var pastMonth = "12";
				}else{
					var pastMonth = currMonth - 1;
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
			
				//logDebug("begDate: " + begDate);
				//logDebug("endDate: " + endDate);
				editAppSpecific("Begin Date Range of Report", begDate, repChildID);
				editAppSpecific("End Date Range of Report", endDate, repChildID);
				priorReportChild = findPriorReportChild(capId, repChildID, new Date());
				if (priorReportChild != null) {
					copyHaulerTonnageTable(priorReportChild, repChildID);
				}
				else { logDebug("No prior report child"); }
				
				var emailTemplate = emailTemplate_Qtrly; 
				var sendEmailToContactTypes = sendEmailToContactTypes_Qtrly; 
				var addToSet = true;
				if (sendEmailToContactTypes.length > 0 && emailTemplate) {
					var conTypeArray = sendEmailToContactTypes.split(",");
					//var sendAllContacts = conTypeArray.indexOf("ALL") >= 0 || conTypeArray.indexOf("All") >= 0 || conTypeArray.indexOf("all") >= 0;
					//var sendPrimaryContact = conTypeArray.indexOf("PRIMARY") >= 0 || conTypeArray.indexOf("Primary") >= 0 || conTypeArray.indexOf("primary") >= 0;
					
					// create an array of contactObjs
					var conArray = [];
					var capContactArray = false;
					var capContactResult = aa.people.getCapContactByCapID(capId);
						if (capContactResult.getSuccess()) {
							capContactArray = capContactResult.getOutput();
						}
					if (capContactArray) {
						for (var yy in capContactArray) {
							conArray.push(new contactObj(capContactArray[yy]));
						}
					}
					// filter based on business rules in params
					var sendArray = [];
					var emailArray = new Array();
					var thisEmail = "";
					for (thisCon in conArray) {
						var c = conArray[thisCon];  
						//logDebug("c.people.getEmail(): " + c.people.getEmail());
						
						//logDebug("sendPrimaryContact: " + sendPrimaryContact);
						//if ((c.primary && sendPrimaryContact) || sendAllContacts) 
						//logDebug("c.people.getFlag(): " + c.people.getFlag());
						//logDebug("sendPrimaryContact: " + sendPrimaryContact);
						//if ((c.people.getFlag()=="Y" && sendPrimaryContact) || sendAllContacts) {
						//	sendArray.push(c); 
						//}
						
						if (conTypeArray.length > 0) {
							for (thisType in conTypeArray) {
								if (c.type == conTypeArray[thisType]) {
									//aa.print("c = " + c);
									
									//Check for duplicate emails
									thisEmail = c.people.getEmail();
									logDebug("thisEmail = " + thisEmail);
									if (thisEmail != null && thisEmail != "") {
										var duplicateEmail = false;
										if (emailArray.length == 0) {
											//aa.print("*pushing into emailArray = " + thisEmail);
											emailArray.push(thisEmail);
										} else {
											for (e in emailArray) {
												if (thisEmail == emailArray[e]) {
													duplicateEmail = true;
													logDebug("Found duplicate email, bypassing: " + c);
												}
											}
										}
									}
									if (!duplicateEmail) {
										//aa.print("**pushing c = " + c);
										sendArray.push(c); 
									}
								}
							}
						}
					}
					
					// process each qualified contact
					for (var i in sendArray) {
						//  create set
						
						//var channel = ("" + lookup("CONTACT_PREFERRED_CHANNEL","" + sendArray[i].capContact.getPreferredChannel())).toUpperCase();
						//logDebug("Notification requested for " + sendArray[i] + " preferred channel: " + channel);
						//if (channel.indexOf("EMAIL") >= 0 || channel.indexOf("E-MAIL") >= 0) {
						
							logDebug("Notification requested for " + sendArray[i]);
							var toEmail = sendArray[i].capContact.getEmail();
							if (!toEmail) {
									//logDebug("Email channel detected but contact has no email address");
									logDebug("Contact has no email address");
									continue;
								}
							else {
								emailParameters = aa.util.newHashtable();
								c.getEmailTemplateParams(emailParameters);
								addParameter(emailParameters, "$$altid$$", altId);
								addParameter(emailParameters, "$$businessName$$", cap.getSpecialText());
								var capId4Email = aa.cap.createCapIDScriptModel(capId.getID1(), capId.getID2(), capId.getID3());
								var fileNames = [];
								aa.document.sendEmailAndSaveAsDocument(sysFromEmail, toEmail, "", emailTemplate, emailParameters, capId4Email, fileNames);
								logDebug("Sent Email template " + emailTemplate + " to " + sendArray[i]+ " : " + toEmail);
								addToSet = false;						
							}
						//}
					}
				}
				
				if (!addToSet) {
					updateTask(taskName, taskStatus, "Updated via "+batchJobName);  // only do this if contact has an email address
				}
				if (addToSet && setPrefix != "") {
					if(setNotCreated){
						createSet();
						setNotCreated = false;
					}
					logDebug("setPrefix: "+ setPrefix);
					//logDebug("channel: "+ channel);
					logDebug("setType: "+ setType);
					channel = "Report Not Emailed";					
					logDebug(setName);
					//var s = new capSet(setPrefix + ":" + channel,setPrefix + ":" + channel,setType,channel  + " notification records processed by Batch Job " + batchJobName + " Job ID " + batchJobID);
					var s = new capSet(setName,setName,setType,channel  + " notification records processed by Batch Job " + batchJobName + " Job ID " + batchJobID);
		
					s.status = "Active";
					s.update(); logDebug("Set Status = " + s.status);
					s.add(capId);
					
					// get staff assigned to Monitoring task and put email in an arary
					wf = aa.workflow.getTaskItemByCapID(capId,null).getOutput();
					var caseMgrEmail = false;
					var caseMgr = false;
					for(x in wf) {
						fTask = wf[x]; 
						thisTaskName=""+fTask.getTaskDescription();
						if ( (thisTaskName=="Monitoring") || (thisTaskName == taskName) ){
							var caseMgr = wf[x].getAssignedStaff().getFirstName()+ " " +wf[x].getAssignedStaff().getLastName();
							var caseMgrName = wf[x].getAssignedStaff().getFirstName() + " " + wf[x].getAssignedStaff().getLastName();
							var applicUserId = aa.person.getUser(wf[x].getAssignedStaff().getFirstName(),wf[x].getAssignedStaff().getMiddleName(),wf[x].getAssignedStaff().getLastName()).getOutput();
							var caseMgrEmail =applicUserId.getEmail();
						}
					} 
					if(caseMgrEmail && caseMgrEmail.indexOf("@")>0){
						if (!IsStrInArry(caseMgrEmail, caseMgrEmails))
							caseMgrEmails.push(caseMgrEmail);
					}else{
						if(matches(caseMgr,null+" "+null,false,"")){
							logDebug("No user assigned to task " + taskName);
						}else{
							logDebug("No valid email address for user ID " +caseMgrName);
						}
					}
				}
			//}else{
			//	logDebug("Record has a quarterly reporting frequency and it is not the correct month.");
			//}
		}

		capCount++;
		//if (capCount == 3) return; //for testing
		//if (flagUpdateAltId) return; //for testing

		//testing ************************************************************
		//if (altId == "PER-20-051-REN19") break;
		
	}
	
	if(!setNotCreated && caseMgrEmails.length > 0){
		logDebug("Emailing " + caseMgrEmails.join(";"));
		email(caseMgrEmails.join(';'), sysFromEmail, "Set created for Permit Monitoring", setName +" has been created for all records with contacts who have not received their reports via email.") ;
	}
	logDebug("Total CAPS qualified : " + myCaps.length);
	logDebug("Total CAPS processed: " + capCount);
	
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

function createTempRecordLocal(cType, vContactType, sourceCapId) // optional ASI groups to ignore
{
	var childId = null
	var cTypeArray = cType.split("/");
	try {
		var sourceCap = aa.cap.getCap(sourceCapId).getOutput();
		var sourceCapModel = sourceCap.getCapModel();
		var sourceAppName = sourceCapModel.getSpecialText();
		logDebug("Inside createTempRecordLocal(), App Name = " + sourceAppName);

		ctm = aa.proxyInvoker.newInstance("com.accela.aa.aamain.cap.CapTypeModel").getOutput();
		ctm.setGroup(cTypeArray[0]);
		ctm.setType(cTypeArray[1]);
		ctm.setSubType(cTypeArray[2]);
		ctm.setCategory(cTypeArray[3]);
		childId = aa.cap.createSimplePartialRecord(ctm, sourceAppName, "INCOMPLETE EST").getOutput();
		/***********************************/
		if(sourceCapId != null){
			//aa.cap.createAppHierarchy(sourceCapId, childId);
			copyAddresses(sourceCapId, childId);
			copyParcels(sourceCapId, childId);
			copyOwner(sourceCapId, childId);
			if (String(vContactType).toUpperCase() == "ALL" || String(vContactType).toUpperCase() == "" || String(vContactType).toUpperCase() == "UNDEFINED"){
				copyContacts(sourceCapId, childId)
			}
			else{
				copyContacts(sourceCapId, childId, vContactType);
				}
			copyLicensedProf(sourceCapId, childId);		
		}
		/*************************************/
	} catch (err) {
		aa.print("createChildTempRecord Error occured: " + err.message);
	}
	return childId;
}

function copyHaulerTonnageTable(fromCapId, toCapId) {
			
		tmpTable = loadASITable("HAULER TONNAGE", fromCapId);
		newTable = new Array();
		if (tmpTable && tmpTable.length > 0) {
			for (var rowIndex in tmpTable) {
				thisRow = tmpTable[rowIndex];
				for (var colName in thisRow) {
					logDebug("Processing column " + colName);
					if (colName.indexOf("Adjustment") == 0 || colName == "Tons") {
						thisRow[colName] = new asiTableValObj(colName, "", "N");
					}
					else {
						thisRow[colName] = new asiTableValObj(String(colName), String(thisRow[colName]), "N");
					}
				}
				newTable.push(thisRow);
			}
			addASITable("HAULER TONNAGE", newTable, toCapId);
		}
 	
}

function updateReportChildAltID(parentCapId, childID) {
	var altYear = "" + sysDate.getYear().toString().substring(2,4);
	var altMonth = sysDate.getMonth();
	var altQuarter = "Q";
	//if(altMonth>6){ // 3/7/2018, ghess: modified per Ken & Ben
	///	altYear++;
	///}
	//should be previous quarter from current
	if(altMonth<4){
		altYear--;
	}
	//var parAltId =  parentCapId.getCustomID(); // modified to full permit id per discussion 3/1/2018
	//var altLen = parAltId.length() - 6;
	//var newAltId = parAltId.substring(0,altLen);
	var newAltId =  parentCapId.getCustomID();
	if(matches(altMonth,7,8,9)) altQuarter+="2";
	if(matches(altMonth,10,11,12)) altQuarter+="3";
	if(matches(altMonth,1,2,3)) altQuarter+="4";
	if(matches(altMonth,4,5,6)) altQuarter+="1";
	newAltId += "-" + altYear + altQuarter;
	var updResult = aa.cap.updateCapAltID(childID, newAltId);
	if(updResult.getSuccess()){
		logDebug("Alt ID updated to " + newAltId);
	}else{
		logDebug("Error updating AltID (" + newAltId + "): " +updResult.getErrorMessage());
	}
}

function findPriorReportChild(parentCapID, childCapID, jsChildCreationDate) {
	retValue = null;
	// itemCap is the parent, we have just create a new child
	childArr = getChildren("Sanitation/AB939/Reporting/NA", parentCapID);
	latestChDate = new Date("01/01/1900");
	for (var cIndex in childArr) {
		thisChild = childArr[cIndex];
		if (thisChild.toString() == childCapID.toString()) continue;
		thisChildCap = aa.cap.getCap(childCapID).getOutput();
		creationDateObj = thisChildCap.getFileDate();
		childCreateDate = "" + creationDateObj.getMonth() + "/" + creationDateObj.getDayOfMonth() + "/" + creationDateObj.getYear();
		createJSDate = new Date(childCreateDate);
		if (createJSDate>latestChDate) {
			latestChDate = createJSDate;
			retValue = thisChild;
		}
	}
	return retValue;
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

function createSet(){
try{
	if (setPrefix != "") {
		var yy = startDate.getFullYear().toString().substr(2, 2);
		var mm = (startDate.getMonth() + 1).toString();
		if (mm.length < 2)
			mm = "0" + mm;
		var dd = startDate.getDate().toString();
		if (dd.length < 2)
			dd = "0" + dd;
		var hh = startDate.getHours().toString();
		if (hh.length < 2)
			hh = "0" + hh;
		var mi = startDate.getMinutes().toString();
		if (mi.length < 2)
			mi = "0" + mi;

		setPrefix+= ":" + yy + mm + dd;
	}
	//  create Set of Sets if we are using notify sets
	var masterSet;
	if (setPrefix != "") {
		var masterSet = setPrefix + ":MASTER";
		aa.set.createSet(masterSet,masterSet,"SETS","Contains all sets created by Batch Job " + batchJobName + " Job ID " + batchJobID);
	}
}catch (err){
	logDebug("An error occurred in createSet: " + err.message);
	logDebug(err.stack);

}};

function contactObj(ccsm)  {

    this.people = null;         // for access to the underlying data
    this.capContact = null;     // for access to the underlying data
    this.capContactScript = null;   // for access to the underlying data
    this.capId = null;
    this.type = null;
    this.seqNumber = null;
    this.refSeqNumber = null;
    this.asiObj = null;
    this.asi = new Array();    // associative array of attributes
    this.primary = null;
    this.relation = null;
    this.addresses = null;  // array of addresses
    this.validAttrs = false;
        
    this.capContactScript = ccsm;
    if (ccsm)  {
        if (ccsm.getCapContactModel == undefined) {  // page flow
            this.people = this.capContactScript.getPeople();
            this.refSeqNumber = this.capContactScript.getRefContactNumber();
            }
        else {
            this.capContact = ccsm.getCapContactModel();
            this.people = this.capContact.getPeople();
            this.refSeqNumber = this.capContact.getRefContactNumber();
            if (this.people.getAttributes() != null) {
                this.asiObj = this.people.getAttributes().toArray();
                if (this.asiObj != null) {
                    for (var xx1 in this.asiObj) this.asi[this.asiObj[xx1].attributeName] = this.asiObj[xx1];
                    this.validAttrs = true; 
                }   
            }
        }  

        //this.primary = this.capContact.getPrimaryFlag().equals("Y");
        this.relation = this.people.relation;
        this.seqNumber = this.people.contactSeqNumber;
        this.type = this.people.getContactType();
        this.capId = this.capContactScript.getCapID();
        var contactAddressrs = aa.address.getContactAddressListByCapContact(this.capContact);
        if (contactAddressrs.getSuccess()) {
            this.addresses = contactAddressrs.getOutput();
            var contactAddressModelArr = convertContactAddressModelArr(contactAddressrs.getOutput());
            this.people.setContactAddressList(contactAddressModelArr);
            }
        else {
            pmcal = this.people.getContactAddressList();
            if (pmcal) {
                this.addresses = pmcal.toArray();
            }
        }
    }       
        this.toString = function() { return this.capId + " : " + this.type + " " + this.people.getLastName() + "," + this.people.getFirstName() + " (id:" + this.seqNumber + "/" + this.refSeqNumber + ") #ofAddr=" + this.addresses.length + " primary=" + this.primary;  }
        
        this.getEmailTemplateParams = function (params) {
            addParameter(params, "$$LastName$$", this.people.getLastName());
            addParameter(params, "$$FirstName$$", this.people.getFirstName());
            addParameter(params, "$$MiddleName$$", this.people.getMiddleName());
            addParameter(params, "$$BusinesName$$", this.people.getBusinessName());
            addParameter(params, "$$ContactSeqNumber$$", this.seqNumber);
            addParameter(params, "$$ContactType$$", this.type);
            addParameter(params, "$$Relation$$", this.relation);
            addParameter(params, "$$Phone1$$", this.people.getPhone1());
            addParameter(params, "$$Phone2$$", this.people.getPhone2());
            addParameter(params, "$$Email$$", this.people.getEmail());
            addParameter(params, "$$AddressLine1$$", this.people.getCompactAddress().getAddressLine1());
            addParameter(params, "$$AddressLine2$$", this.people.getCompactAddress().getAddressLine2());
            addParameter(params, "$$City$$", this.people.getCompactAddress().getCity());
            addParameter(params, "$$State$$", this.people.getCompactAddress().getState());
            addParameter(params, "$$Zip$$", this.people.getCompactAddress().getZip());
            addParameter(params, "$$Fax$$", this.people.getFax());
            addParameter(params, "$$Country$$", this.people.getCompactAddress().getCountry());
            addParameter(params, "$$FullName$$", this.people.getFullName());
            return params;
            }
        
        this.replace = function(targetCapId) { // send to another record, optional new contact type
        
            var newType = this.type;
            if (arguments.length == 2) newType = arguments[1];
            //2. Get people with target CAPID.
            var targetPeoples = getContactObjs(targetCapId,[String(newType)]);
            //3. Check to see which people is matched in both source and target.
            for (var loopk in targetPeoples)  {
                var targetContact = targetPeoples[loopk];
                if (this.equals(targetPeoples[loopk])) {
                    targetContact.people.setContactType(newType);
                    aa.people.copyCapContactModel(this.capContact, targetContact.capContact);
                    targetContact.people.setContactAddressList(this.people.getContactAddressList());
                    overwriteResult = aa.people.editCapContactWithAttribute(targetContact.capContact);
                    if (overwriteResult.getSuccess())
                        logDebug("overwrite contact " + targetContact + " with " + this);
                    else
                        logDebug("error overwriting contact : " + this + " : " + overwriteResult.getErrorMessage());
                    return true;
                    }
                }

                var tmpCapId = this.capContact.getCapID();
                var tmpType = this.type;
                this.people.setContactType(newType);
                this.capContact.setCapID(targetCapId);
                createResult = aa.people.createCapContactWithAttribute(this.capContact);
                if (createResult.getSuccess())
                    logDebug("(contactObj) contact created : " + this);
                else
                    logDebug("(contactObj) error creating contact : " + this + " : " + createResult.getErrorMessage());
                this.capContact.setCapID(tmpCapId);
                this.type = tmpType;
                return true;
        }

        this.equals = function(t) {
            if (t == null) return false;
            if (!String(this.people.type).equals(String(t.people.type))) { return false; }
            if (!String(this.people.getFirstName()).equals(String(t.people.getFirstName()))) { return false; }
            if (!String(this.people.getLastName()).equals(String(t.people.getLastName()))) { return false; }
            if (!String(this.people.getFullName()).equals(String(t.people.getFullName()))) { return false; }
            if (!String(this.people.getBusinessName()).equals(String(t.people.getBusinessName()))) { return false; }
            return  true;
        }
        
        this.saveBase = function() {
            // set the values we store outside of the models.
            this.people.setContactType(this.type);
            this.capContact.setPrimaryFlag(this.primary ? "Y" : "N");
            this.people.setRelation(this.relation);
            saveResult = aa.people.editCapContact(this.capContact);
            if (saveResult.getSuccess())
                logDebug("(contactObj) base contact saved : " + this);
            else
                logDebug("(contactObj) error saving base contact : " + this + " : " + saveResult.getErrorMessage());
            }               
        
        this.save = function() {
            // set the values we store outside of the models
            this.people.setContactType(this.type);
            this.capContact.setPrimaryFlag(this.primary ? "Y" : "N");
            this.people.setRelation(this.relation);
            this.capContact.setPeople(this.people);
            saveResult = aa.people.editCapContactWithAttribute(this.capContact);
            if (saveResult.getSuccess())
                logDebug("(contactObj) contact saved : " + this);
            else
                logDebug("(contactObj) error saving contact : " + this + " : " + saveResult.getErrorMessage());
            }

        //get method for Attributes
        this.getAttribute = function (vAttributeName){
            var retVal = null;
            if(this.validAttrs){
                var tmpVal = this.asi[vAttributeName.toString().toUpperCase()];
                if(tmpVal != null)
                    retVal = tmpVal.getAttributeValue();
            }
            return retVal;
        }
        
        //Set method for Attributes
        this.setAttribute = function(vAttributeName,vAttributeValue){
            var retVal = false;
            if(this.validAttrs){
                var tmpVal = this.asi[vAttributeName.toString().toUpperCase()];
                if(tmpVal != null){
                    tmpVal.setAttributeValue(vAttributeValue);
                    retVal = true;
                }
            }
            return retVal;
        }

        this.remove = function() {
            var removeResult = aa.people.removeCapContact(this.capId, this.seqNumber)
            if (removeResult.getSuccess())
                logDebug("(contactObj) contact removed : " + this + " from record " + this.capId.getCustomID());
            else
                logDebug("(contactObj) error removing contact : " + this + " : from record " + this.capId.getCustomID() + " : " + removeResult.getErrorMessage());
            }

        this.isSingleAddressPerType = function() {
            if (this.addresses.length > 1) 
                {
                
                var addrTypeCount = new Array();
                for (y in this.addresses) 
                    {
                    thisAddr = this.addresses[y];
                    addrTypeCount[thisAddr.addressType] = 0;
                    }

                for (yy in this.addresses) 
                    {
                    thisAddr = this.addresses[yy];
                    addrTypeCount[thisAddr.addressType] += 1;
                    }

                for (z in addrTypeCount) 
                    {
                    if (addrTypeCount[z] > 1) 
                        return false;
                    }
                }
            else
                {
                return true;    
                }

            return true;

            }

        this.getAddressTypeCounts = function() { //returns an associative array of how many adddresses are attached.
           
            var addrTypeCount = new Array();
            
            for (y in this.addresses) 
                {
                thisAddr = this.addresses[y];
                addrTypeCount[thisAddr.addressType] = 0;
                }

            for (yy in this.addresses) 
                {
                thisAddr = this.addresses[yy];
                addrTypeCount[thisAddr.addressType] += 1;
                }

            return addrTypeCount;

            }

        this.createPublicUser = function() {

            if (!this.capContact.getEmail())
            { logDebug("(contactObj) Couldn't create public user for : " + this +  ", no email address"); return false; }

            if (String(this.people.getContactTypeFlag()).equals("organization"))
            { logDebug("(contactObj) Couldn't create public user for " + this + ", the contact is an organization"); return false; }
            
            // check to see if public user exists already based on email address
            var getUserResult = aa.publicUser.getPublicUserByEmail(this.capContact.getEmail())
            if (getUserResult.getSuccess() && getUserResult.getOutput()) {
                userModel = getUserResult.getOutput();
                logDebug("(contactObj) createPublicUserFromContact: Found an existing public user: " + userModel.getUserID());
            }

            if (!userModel) // create one
                {
                logDebug("(contactObj) CreatePublicUserFromContact: creating new user based on email address: " + this.capContact.getEmail()); 
                var publicUser = aa.publicUser.getPublicUserModel();
                publicUser.setFirstName(this.capContact.getFirstName());
                publicUser.setLastName(this.capContact.getLastName());
                publicUser.setEmail(this.capContact.getEmail());
                publicUser.setUserID(this.capContact.getEmail());
                publicUser.setPassword("e8248cbe79a288ffec75d7300ad2e07172f487f6"); //password : 1111111111
                publicUser.setAuditID("PublicUser");
                publicUser.setAuditStatus("A");
                publicUser.setCellPhone(this.people.getPhone2());

                var result = aa.publicUser.createPublicUser(publicUser);
                if (result.getSuccess()) {

                logDebug("(contactObj) Created public user " + this.capContact.getEmail() + "  sucessfully.");
                var userSeqNum = result.getOutput();
                var userModel = aa.publicUser.getPublicUser(userSeqNum).getOutput()

                // create for agency
                aa.publicUser.createPublicUserForAgency(userModel);

                // activate for agency
                var userPinBiz = aa.proxyInvoker.newInstance("com.accela.pa.pin.UserPINBusiness").getOutput()
                userPinBiz.updateActiveStatusAndLicenseIssueDate4PublicUser(aa.getServiceProviderCode(),userSeqNum,"ADMIN");

                // reset password
                var resetPasswordResult = aa.publicUser.resetPassword(this.capContact.getEmail());
                if (resetPasswordResult.getSuccess()) {
                    var resetPassword = resetPasswordResult.getOutput();
                    userModel.setPassword(resetPassword);
                    logDebug("(contactObj) Reset password for " + this.capContact.getEmail() + "  sucessfully.");
                } else {
                    logDebug("(contactObj **WARNING: Reset password for  " + this.capContact.getEmail() + "  failure:" + resetPasswordResult.getErrorMessage());
                }

                // send Activate email
                aa.publicUser.sendActivateEmail(userModel, true, true);

                // send another email
                aa.publicUser.sendPasswordEmail(userModel);
                }
                else {
                    logDebug("(contactObj) **WARNIJNG creating public user " + this.capContact.getEmail() + "  failure: " + result.getErrorMessage()); return null;
                }
            }

        //  Now that we have a public user let's connect to the reference contact       
            
        if (this.refSeqNumber)
            {
            logDebug("(contactObj) CreatePublicUserFromContact: Linking this public user with reference contact : " + this.refSeqNumber);
            aa.licenseScript.associateContactWithPublicUser(userModel.getUserSeqNum(), this.refSeqNumber);
            }
            

        return userModel; // send back the new or existing public user
        }

        this.getCaps = function() { // option record type filter

        
            if (this.refSeqNumber) {
                aa.print("ref seq : " + this.refSeqNumber);
                var capTypes = null;
                var resultArray = new Array();
                if (arguments.length == 1) capTypes = arguments[0];

                var pm = aa.people.createPeopleModel().getOutput().getPeopleModel(); 
                var ccb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.CapContactDAOOracle").getOutput(); 
                pm.setServiceProviderCode(aa.getServiceProviderCode()) ; 
                pm.setContactSeqNumber(this.refSeqNumber); 

                var cList = ccb.getCapContactsByRefContactModel(pm).toArray();
                
                for (var j in cList) {
                    var thisCapId = aa.cap.getCapID(cList[j].getCapID().getID1(),cList[j].getCapID().getID2(),cList[j].getCapID().getID3()).getOutput();
                    if (capTypes && appMatch(capTypes,thisCapId)) {
                        resultArray.push(thisCapId)
                        }
                    }
            }
            
        return resultArray;
        }

        this.getRelatedContactObjs = function() { // option record type filter
        
            if (this.refSeqNumber) {
                var capTypes = null;
                var resultArray = new Array();
                if (arguments.length == 1) capTypes = arguments[0];

                var pm = aa.people.createPeopleModel().getOutput().getPeopleModel(); 
                var ccb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.CapContactDAOOracle").getOutput(); 
                pm.setServiceProviderCode(aa.getServiceProviderCode()) ; 
                pm.setContactSeqNumber(this.refSeqNumber); 

                var cList = ccb.getCapContactsByRefContactModel(pm).toArray();
                
                for (var j in cList) {
                    var thisCapId = aa.cap.getCapID(cList[j].getCapID().getID1(),cList[j].getCapID().getID2(),cList[j].getCapID().getID3()).getOutput();
                    if (capTypes && appMatch(capTypes,thisCapId)) {
                        var ccsm = aa.people.getCapContactByPK(thisCapId, cList[j].getPeople().contactSeqNumber).getOutput();
                        var newContactObj = new contactObj(ccsm);
                        resultArray.push(newContactObj)
                        }
                    }
            }
            
        return resultArray;
        }
        
        
        
        this.createRefLicProf = function(licNum,rlpType,addressType,licenseState) {
            
            // optional 3rd parameter serv_prov_code
            var updating = false;
            var serv_prov_code_4_lp = aa.getServiceProviderCode();
            if (arguments.length == 5) {
                serv_prov_code_4_lp = arguments[4];
                aa.setDelegateAgencyCode(serv_prov_code_4_lp);
                }
            
            // addressType = one of the contact address types, or null to pull from the standard contact fields.
            var newLic = getRefLicenseProf(licNum);

            if (newLic) {
                updating = true;
                logDebug("(contactObj) Updating existing Ref Lic Prof : " + licNum);
                }
            else {
                var newLic = aa.licenseScript.createLicenseScriptModel();
                }

            peop = this.people;
            cont = this.capContact;
            if (cont.getFirstName() != null) newLic.setContactFirstName(cont.getFirstName());
            if (peop.getMiddleName() != null) newLic.setContactMiddleName(peop.getMiddleName()); // use people for this
            if (cont.getLastName() != null) if (peop.getNamesuffix() != null) newLic.setContactLastName(cont.getLastName() + " " + peop.getNamesuffix()); else newLic.setContactLastName(cont.getLastName());
            if (peop.getBusinessName() != null) newLic.setBusinessName(peop.getBusinessName());
            if (peop.getPhone1() != null) newLic.setPhone1(peop.getPhone1());
            if (peop.getPhone2() != null) newLic.setPhone2(peop.getPhone2());
            if (peop.getEmail() != null) newLic.setEMailAddress(peop.getEmail());
            if (peop.getFax() != null) newLic.setFax(peop.getFax());
            newLic.setAgencyCode(serv_prov_code_4_lp);
            newLic.setAuditDate(sysDate);
            newLic.setAuditID(currentUserID);
            newLic.setAuditStatus("A");
            newLic.setLicenseType(rlpType);
            newLic.setStateLicense(licNum);
            newLic.setLicState(licenseState);
            //setting this field for a future enhancement to filter license types by the licensing board field. (this will be populated with agency names)
            var agencyLong = lookup("CONTACT_ACROSS_AGENCIES",servProvCode);
            if (!matches(agencyLong,undefined,null,"")) newLic.setLicenseBoard(agencyLong); else newLic.setLicenseBoard("");
 
            var addr = null;

            if (addressType) {
                for (var i in this.addresses) {
                    cAddr = this.addresses[i];
                    if (addressType.equals(cAddr.getAddressType())) {
                        addr = cAddr;
                    }
                }
            }
            
            if (!addr) addr = peop.getCompactAddress();   //  only used on non-multiple addresses or if we can't find the right multi-address
            
            if (addr.getAddressLine1() != null) newLic.setAddress1(addr.getAddressLine1());
            if (addr.getAddressLine2() != null) newLic.setAddress2(addr.getAddressLine2());
            if (addr.getAddressLine3() != null) newLic.getLicenseModel().setTitle(addr.getAddressLine3());
            if (addr.getCity() != null) newLic.setCity(addr.getCity());
            if (addr.getState() != null) newLic.setState(addr.getState());
            if (addr.getZip() != null) newLic.setZip(addr.getZip());
            if (addr.getCountryCode() != null) newLic.getLicenseModel().setCountryCode(addr.getCountryCode());
            
            if (updating)
                myResult = aa.licenseScript.editRefLicenseProf(newLic);
            else
                myResult = aa.licenseScript.createRefLicenseProf(newLic);

            if (arguments.length == 5) {
                aa.resetDelegateAgencyCode();
            }
                
            if (myResult.getSuccess())
                {
                logDebug("Successfully added/updated License No. " + licNum + ", Type: " + rlpType + " From Contact " + this);
                return true;
                }
            else
                {
                logDebug("**WARNING: can't create ref lic prof: " + myResult.getErrorMessage());
                return false;
                }
        }
        
        this.getAKA = function() {
            var aka = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.PeopleAKABusiness").getOutput();
            if (this.refSeqNumber) {
                return aka.getPeopleAKAListByContactNbr(aa.getServiceProviderCode(),String(this.refSeqNumber)).toArray();
                }
            else {
                logDebug("contactObj: Cannot get AKA names for a non-reference contact");
                return false;
                }
            }
            
        this.addAKA = function(firstName,middleName,lastName,fullName,startDate,endDate) {
            if (!this.refSeqNumber) {
                logDebug("contactObj: Cannot add AKA name for non-reference contact");
                return false;
                }
                
            var aka = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.PeopleAKABusiness").getOutput();
            var args = new Array();
            var akaModel = aa.proxyInvoker.newInstance("com.accela.orm.model.contact.PeopleAKAModel",args).getOutput();
            var auditModel = aa.proxyInvoker.newInstance("com.accela.orm.model.common.AuditModel",args).getOutput();

            var a = aka.getPeopleAKAListByContactNbr(aa.getServiceProviderCode(),String(this.refSeqNumber));
            akaModel.setServiceProviderCode(aa.getServiceProviderCode());
            akaModel.setContactNumber(parseInt(this.refSeqNumber));
            akaModel.setFirstName(firstName);
            akaModel.setMiddleName(middleName);
            akaModel.setLastName(lastName);
            akaModel.setFullName(fullName);
            akaModel.setStartDate(startDate);
            akaModel.setEndDate(endDate);
            auditModel.setAuditDate(new Date());
            auditModel.setAuditStatus("A");
            auditModel.setAuditID("ADMIN");
            akaModel.setAuditModel(auditModel);
            a.add(akaModel);

            aka.saveModels(aa.getServiceProviderCode(), this.refSeqNumber, a);
            }

        this.removeAKA = function(firstName,middleName,lastName) {
            if (!this.refSeqNumber) {
                logDebug("contactObj: Cannot remove AKA name for non-reference contact");
                return false;
                }
            
            var removed = false;
            var aka = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.PeopleAKABusiness").getOutput();
            var l = aka.getPeopleAKAListByContactNbr(aa.getServiceProviderCode(),String(this.refSeqNumber));
            
            var i = l.iterator();
            while (i.hasNext()) {
                var thisAKA = i.next();
                if ((!thisAKA.getFirstName() || thisAKA.getFirstName().equals(firstName)) && (!thisAKA.getMiddleName() || thisAKA.getMiddleName().equals(middleName)) && (!thisAKA.getLastName() || thisAKA.getLastName().equals(lastName))) {
                    i.remove();
                    logDebug("contactObj: removed AKA Name : " + firstName + " " + middleName + " " + lastName);
                    removed = true;
                    }
                }   
                    
            if (removed)
                aka.saveModels(aa.getServiceProviderCode(), this.refSeqNumber, l);
            }

        this.hasPublicUser = function() { 
            if (this.refSeqNumber == null) return false;
            var s_publicUserResult = aa.publicUser.getPublicUserListByContactNBR(aa.util.parseLong(this.refSeqNumber));
            
            if (s_publicUserResult.getSuccess()) {
                var fpublicUsers = s_publicUserResult.getOutput();
                if (fpublicUsers == null || fpublicUsers.size() == 0) {
                    logDebug("The contact("+this.refSeqNumber+") is not associated with any public user.");
                    return false;
                } else {
                    logDebug("The contact("+this.refSeqNumber+") is associated with "+fpublicUsers.size()+" public users.");
                    return true;
                }
            } else { logMessage("**ERROR: Failed to get public user by contact number: " + s_publicUserResult.getErrorMessage()); return false; }
        }

        this.linkToPublicUser = function(pUserId) { 
           
            if (pUserId != null) {
                var pSeqNumber = pUserId.replace('PUBLICUSER','');
                
                var s_publicUserResult = aa.publicUser.getPublicUser(aa.util.parseLong(pSeqNumber));

                if (s_publicUserResult.getSuccess()) {
                    var linkResult = aa.licenseScript.associateContactWithPublicUser(pSeqNumber, this.refSeqNumber);

                    if (linkResult.getSuccess()) {
                        logDebug("Successfully linked public user " + pSeqNumber + " to contact " + this.refSeqNumber);
                    } else {
                        logDebug("Failed to link contact to public user");
                        return false;
                    }
                } else {
                    logDebug("Could not find a public user with the seq number: " + pSeqNumber);
                    return false;
                }


            } else {
                logDebug("No public user id provided");
                return false;
            }
        }

        this.sendCreateAndLinkNotification = function() {
            //for the scenario in AA where a paper application has been submitted
            var toEmail = this.people.getEmail();

            if (toEmail) {
                var params = aa.util.newHashtable();
                getACARecordParam4Notification(params,acaUrl);
                addParameter(params, "$$licenseType$$", cap.getCapType().getAlias());
                addParameter(params,"$$altID$$",capIDString);
                var notificationName;

                if (this.people.getContactTypeFlag() == "individual") {
                    notificationName = this.people.getFirstName() + " " + this.people.getLastName();
                } else {
                    notificationName = this.people.getBusinessName();
                }

                if (notificationName)
                    addParameter(params,"$$notificationName$$",notificationName);
                if (this.refSeqNumber) {
                    var v = new verhoeff();
                    var pinCode = v.compute(String(this.refSeqNumber));
                    addParameter(params,"$$pinCode$$",pinCode);

                    sendNotification(sysFromEmail,toEmail,"","PUBLICUSER CREATE AND LINK",params,null);                    
                }

                               
            }

        }

        this.getRelatedRefContacts = function() { //Optional relationship types array 
            
            var relTypes;
            if (arguments.length > 0) relTypes = arguments[0];
            
            var relConsArray = new Array();

            if (matches(this.refSeqNumber,null,undefined,"")) return relConsArray;

            //check as the source
            var xrb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.XRefContactEntityBusiness").getOutput();
            xRefContactEntityModel = aa.people.getXRefContactEntityModel().getOutput();
            xRefContactEntityModel.setContactSeqNumber(parseInt(this.refSeqNumber));
            x = xrb.getXRefContactEntityList(xRefContactEntityModel);


            if (x.size() > 0) {
                var relConList = x.toArray();

                for (var zz in relConList) {
                    var thisRelCon = relConList[zz];
                    var addThisCon = true;
                    if (relTypes) {
                        addThisCon = exists(thisRelCon.getEntityID4(),relTypes);
                    }

                    if (addThisCon) {
                        var peopResult = aa.people.getPeople(thisRelCon.getEntityID1());
                        if (peopResult.getSuccess()) {
                            var peop = peopResult.getOutput();
                            relConsArray.push(peop);
                        }
                    }

                }
            }

            //check as the target
            var xrb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.XRefContactEntityBusiness").getOutput();
            xRefContactEntityModel = aa.people.getXRefContactEntityModel().getOutput();
            xRefContactEntityModel.setEntityID1(parseInt(this.refSeqNumber));
            x = xrb.getXRefContactEntityList(xRefContactEntityModel);

            if (x.size() > 0) {
                var relConList = x.toArray();

                for (var zz in relConList) {
                    var thisRelCon = relConList[zz];
                    var addThisCon = true;
                    if (relTypes) {
                        addThisCon = exists(thisRelCon.getEntityID4(),relTypes);
                    }

                    if (addThisCon) {
                        var peopResult = aa.people.getPeople(thisRelCon.getContactSeqNumber());
                        if (peopResult.getSuccess()) {
                            var peop = peopResult.getOutput();
                            relConsArray.push(peop);
                        }
                    }

                }
            }           

            return relConsArray;
        }
    }
	
	
function IsStrInArry(eVal, argArr) {
	for (var x in argArr) {
		if (eVal == argArr[x]) {
			return true;
		}
	}
	return false;
}
//last update from INCLUDES_CUSTOM 5/3/2018
function updateReportingRecId(parentCapId) {
try{
// This updates the Alt Id of a CAP object, presuming the AB939 Reporting record type
//
// Input Parameters:
//	updateReportingRecId - cap Id string of parent to Reporting record

	//aa.print("Inside updateReportingRecId...");
	//aa.print("parentCapId = " + parentCapId);
	

		var altYear = "" + sysDate.getYear().toString().substring(2,4);
		var altMonth = sysDate.getMonth();
		var altQuarter = "Q";
		//if(altMonth>6){ // 3/8/2018, ghess: modified per Ken & Ben
		///	altYear++;
		///}
		//should be previous quarter from current
		if(altMonth<4){
			altYear--;
		}
		//removing trimming of parent alt id
		//var parAltId =  parentCapId.getCustomID();
		//var altLen = parseInt(parAltId.length()) - 6;
		//var newAltId = parAltId.substring(0,altLen);
		var newAltId =  parentCapId.getCustomID();

		if(matches(altMonth,7,8,9)) altQuarter+="2";
		if(matches(altMonth,10,11,12)) altQuarter+="3";
		if(matches(altMonth,1,2,3)) altQuarter+="4";
		if(matches(altMonth,4,5,6)) altQuarter+="1";
		newAltId += "-" + altYear + altQuarter;
		
		//Search for duplicates alt ids. Add 2 digit extension if found
		var allRptChildren = getChildren("Sanitation/AB939/Reporting/NA",parentCapId); 
		//aa.print("Comparing newAltId: " + newAltId);
		var altIdIncrement = 0;
		
		//count any matching alt id's minus extensions
		for (x in allRptChildren)
		{
			childReportId = allRptChildren[x].getCustomID();
			//aa.print("childReportId = " + childReportId);
			//aa.print("stripped Id   = " + childReportId.substr(0,21));
			if (newAltId == childReportId.substr(0,21)){
				altIdIncrement += 1;
			}
		}
		//if found, add next extension count
		if (altIdIncrement>0) {
			//aa.print("altIdIncrement = " + altIdIncrement);
			var extn = "" + altIdIncrement;
			if (altIdIncrement < 10) {
				extn = "0" + altIdIncrement;
			}
			//extn = extn.substr(extn.length - 2); //substr(id.length - 1); 
			newAltId = newAltId + "-" + extn;
		}
		//aa.print("newAltId = " + newAltId);

	return newAltId;
}
catch (err) {
	logDebug("A JavaScript Error occurred: function updateReportingRecId(): " + err.message);
}
}
