//INCLUDES_CUSTOM FUNCTIONS
// Last Update: 11/14/2019, ghess
// Functions:
//	copyASITableIgnoreCols() - 10/25/19, updated 10/31/19
//  getAllActiveTasks() - Created by Don Bates 8/28/19
//	getProjectParent()
//	getTaskAssignedUser()
//	getRelatedRecordIDs()
//	IsStrInArry()
//	removeNewHaulerLP()
//	removeNewHaulerLP2() - added as alternative, does not look at record contacts (6/8/18)
//	runReportASync()
//	runReportAsyncAttach()
// 	SendNotificationToCapContacts() - updated
//	sendReportInThread() - latest async report execute (5/3/18)
//	updateAuditRecId()
//	updateChildAltID()
//	updateContactAddressFromAddressType() (6/5/18)
//	updateContactsByType() (6/20/2019)
//	updateReportingRecId() (5/3/18)
// copyASITablesIgnore  - Created by Don Bates 9/11/19
// sanFacilityAppRenewCopyFromParent  - 
//     removed email notification 10/17/2019, 
//     added FACILITY COMMUNICATION LOG 10/24/2019
//     Now copies Certication Categories fields 10/25/2019
//     added back in email notification 11/14/2019, 
// getPeople  - Created by Don Bates 9/19/19

function copyASITableIgnoreCols(pFromCapId, pToCapId, pTable) {
	// Function dependencies on addASITable()
	// par4 is optional 0 based string array of columns to ignore
try {

	//aa.print("pFromCapId = " + pFromCapId);
	//aa.print("pToCapId = " + pToCapId);
	//aa.print("pTable = " + pTable);

	var itemCap = pFromCapId;

	var gm = aa.appSpecificTableScript.getAppSpecificTableGroupModel(itemCap).getOutput();
	var ta = gm.getTablesArray()
	var tai = ta.iterator();
	var tableArr = new Array();
	
	var ignoreColumnStr = "";
	if (arguments.length > 3) {
		ignoreColumnStr = arguments[3];
	}
	var ignoreColumnArr = ignoreColumnStr.split(",");
	
	while (tai.hasNext()) {
		var tsm = tai.next();

		var tempObject = new Array();
		var tempArray = new Array();
		var tn = tsm.getTableName() + "";
		var numrows = 0;
		//aa.print("tn = " + tn);
		
		if (tn == pTable) {
			if (!tsm.rowIndex.isEmpty()) {
				var tsmfldi = tsm.getTableField().iterator();
				var tsmcoli = tsm.getColumns().iterator();
				var readOnlyi = tsm.getAppSpecificTableModel().getReadonlyField().iterator(); // get Readonly filed
				var numrows = 1;
				while (tsmfldi.hasNext()) // cycle through fields
				{
					if (!tsmcoli.hasNext() ) // cycle through columns
					{
						var tsmcoli = tsm.getColumns().iterator();
						tempArray.push(tempObject); // end of record
						var tempObject = new Array(); // clear the temp obj
						numrows++;
					}
					var tcol = tsmcoli.next();
					var tval = tsmfldi.next();
					//aa.print("");
					//aa.print("tcol.getColumnName() = " + tcol.getColumnName());
					//aa.print("tval = " + tval);
					

					var readOnly = 'N';
					if (readOnlyi.hasNext()) {
						readOnly = readOnlyi.next();
					}
					
					var ignoreColumnFlag = false;
					for (col in ignoreColumnArr){
						//aa.print("Comparing " + ignoreColumnArr[col]+ " with " + tcol.getColumnName());
						if(ignoreColumnArr[col] == tcol.getColumnName()){
							//aa.print("Found a match to ignore!");
							ignoreColumnFlag = true;
							break;
						}
					}
					
					if (ignoreColumnFlag) {
						var fieldInfo = new asiTableValObj(tcol.getColumnName(), null, readOnly);
						tempObject[tcol.getColumnName()] = fieldInfo;	
						//aa.print("updating column " + tcol.getColumnName() + " to BLANK");
					}
					else{
						var fieldInfo = new asiTableValObj(tcol.getColumnName(), tval, readOnly);
						tempObject[tcol.getColumnName()] = fieldInfo;
						//aa.print("updating column " + tcol.getColumnName() + " to " + tval);
						
					}
				}

				tempArray.push(tempObject); // end of record
				
			}

			addASITable(tn, tempArray, pToCapId);
			logDebug("ASI Table Array : " + tn + " (" + numrows + " Rows)");
		}

	}
}
catch (err) {
	logDebug("A JavaScript Error occured in function copyASITableIgnoreCols(): " + err.message + " at line " + err.lineNumber + " stack: "+ err.stack);
	}
}


function getAllActiveTasks()
	{
	//return a list of active review tasks. if none exist return false
	aryAllTasks = new Array;
	aryReviewTasks = new Array;
	aryActiveTasks = new Array;
	aryAllTasks = loadTasks(capId)
	for(thisTask in aryAllTasks)
		{
		aryReviewTasks.push(thisTask)
		}
	//get all tasks on the record to compare with the Review list
	var workflowResult = aa.workflow.getTasks(capId);
 	if (workflowResult.getSuccess())
		{
  	 	wfObj = workflowResult.getOutput();
		}
	//loop through and check to see if they are active. If they are add them to an array
	for(reviewTask in aryReviewTasks)
		{
		targetTask = aryReviewTasks[reviewTask]
		for (i in wfObj)
			{
			fTask = wfObj[i];
			if (fTask.getTaskDescription().toUpperCase().equals(targetTask.toUpperCase()))
				{
				if (fTask.getActiveFlag().equals("Y"))
					{
					aryActiveTasks.push(targetTask)
					}
				}
			}
		}
	if(aryActiveTasks.length > 0)
		{
		return aryActiveTasks;
		}
	else
		{
		return false;
		}
	}
	
function getProjectParent(pProjType) 
{
try{
	// Searches Related Caps
	// pProjType = Application type marking highest point to search.  Ex. Building/Project/NA/NA
	// assumes pProjType is unique in family, but will return multiple (not tested)
	// Returns AltID array
	
	//aa.print("Inside: getProjectParent()");
	//aa.print("pProjType = " + pProjType);
	//aa.print("capId = " + capId);
	
    var i = 1;
	var typeArray;
	var duplicate = false;
	var childArray = new Array();
	var tempArray = new Array();
	var temp2Array = new Array();
	var searchArray = new Array();
	var childrenFound = false;
	var isMatch;
        while (true)
        {
	 if (!(aa.cap.getProjectParents(capId,i).getSuccess()))
             break;
         i += 1;
        }
        i -= 1;

	getCapResult = aa.cap.getProjectParents(capId,i);
        myArray = new Array();
	myOutArray = new Array();
	//aa.print("getCapResult = " + getCapResult);
	
	if(pProjType != null)
	{
		var typeArray = pProjType.split("/");
		if (typeArray.length != 4)
			logDebug("**ERROR in childGetByCapType function parameter.  The following cap type parameter is incorrectly formatted: " + pCapType);
	}

	if (getCapResult.getSuccess())
	{
		parentArray = getCapResult.getOutput();
		//aa.print("parentArray.length = " + parentArray.length);
		if (parentArray.length)
		{
			for(x in parentArray)
				//aa.print("parentArray[x].getCapType() = " + parentArray[x].getCapType());
				childTypeArray = parentArray[x].getCapType().toString().split("/");
				isMatch = true;
				for (yy in childTypeArray) //looking for matching cap type
				{
				if (!typeArray[yy].equals(childTypeArray[yy]) && !typeArray[yy].equals("*"))
					{
						isMatch = false;
						break;	 
					}
				}
				if(isMatch)
				{
					myArray.push(parentArray[x].getCapModel().getAltID());
					//myArray.push(parentArray[x].getCapModel().getCapID());
				}
		}
	}

	//aa.print("myArray.length = " + myArray.length);
	if (myArray.length)
		childArray = myArray;

	return childArray;
}
catch (err) {
	logDebug("A JavaScript Error occurred: function getProjectParent(): " + err.message);
}
}

/*===========================================
Title: getTaskAssignedUser
Purpose: get the user ID of the person assigned to a specific task 
Author: Lynda Wacht                      
Functional Area : workflow, users
Description : 
Reviewed By: 
Script Type : (EMSE, EB, Pageflow, Batch): EMSE
General Purpose/Client Specific : General
Client developed for : 
Parameters:
                taskName: Text: taskName
                processName: Text: optional workflow process name
                capId: capIdModel: optional--set processName to 'false' if it's not needed
============================================== */
function getTaskAssignedUser(taskName) { // optional cap ID 
try{
                var useProcess = false;
                var processName = "";
                if (arguments.length == 2) {
                                  processName = arguments[1]; // subprocess
                                  if(processName) useProcess = true;
                }
                var itemCap = capId; 
                if (arguments.length == 3) itemCap = arguments[2]; // use cap ID specified in args
                var workflowResult = aa.workflow.getTasks(itemCap);
                if (workflowResult.getSuccess())
                                  wfObj = workflowResult.getOutput();
                else {
                                  logDebug("**ERROR: Failed to get workflow object: " + s_capResult.getErrorMessage());
                                  return false;
                }
                for (var i in wfObj) {
                                fTask = wfObj[i];
                                if (fTask.getTaskDescription().toUpperCase().equals(taskName.toUpperCase()) && (!useProcess || fTask.getProcessCode().equals(processName))) {
                                                var taskUserObj = fTask.getTaskItem().getAssignedUser();
                                                asgUserObj = aa.person.getUser(taskUserObj.getFirstName(),taskUserObj.getMiddleName(),taskUserObj.getLastName()).getOutput();
                                                asgUserID = asgUserObj.getUserID();
                                                return asgUserID;
                                }
                }
                return false;
}catch(err){
                logDebug("An error occurred in getTaskAssignedUser: " + err.message);
                logDebug(err.stack);
}}

function getRelatedRecordIDs(refContactID) {
	var relatedRecordIDs = new Array();
	var peopleModel = aa.people.createPeopleModel().getOutput().getPeopleModel();
	var ccb = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.CapContactDAOOracle").getOutput();
	peopleModel.setServiceProviderCode(aa.getServiceProviderCode());
	peopleModel.setContactSeqNumber(refContactID);
	var cList = ccb.getCapContactsByRefContactModel(peopleModel).toArray();
	for (var cIndex in cList) {
		var thisCon = cList[cIndex];
		var thisCapId = aa.cap.getCapID(thisCon.getCapID().getID1(), thisCon.getCapID().getID2(), thisCon.getCapID().getID3()).getOutput();
		if (appMatch("Sanitation/AB939/Application/NA", thisCapId)) {
			thisCustomID = thisCapId.getCustomID();
			if (!IsStrInArry(thisCustomID, relatedRecordIDs)) 
				relatedRecordIDs.push(thisCustomID);
		}
	}
	return relatedRecordIDs.join(); 
 }

function IsStrInArry(eVal, argArr) {
	for (var x in argArr) {
		if (eVal == argArr[x]) {
			return true;
		}
	}
	return false;
}
function removeNewHaulerLP(){
	 // remove LP of type "New Hauler"
	capContactResult = aa.people.getCapContactByCapID(capId);
	if (capContactResult.getSuccess()) {
		var contactList = capContactResult.getOutput();
		if (contactList != null) {
			for (var yy in contactList) {
				if ("Hauler".equals(contactList[yy].getCapContactModel().getPeople().getContactType())) {
					haulerCon = contactList[yy];
					refContactNum = haulerCon.getCapContactModel().getRefContactNumber();
					logDebug("Reference contact Num is " + refContactNum);
					puContactResult = aa.publicUser.getPublicUserListByContactNBR(aa.util.parseLong(refContactNum));
					if (puContactResult.getSuccess()) {
						puList = puContactResult.getOutput();
						if (puList != null) {
							logDebug("Found " + puList.size() + " public users for this contact");
							for (var i=0;i<puList.size();i++) {
								thisPU = puList.get(i);	// publicUserModel
								refLicResult = aa.licenseScript.getRefLicProfByOnlineUser("" + thisPU.getUserSeqNum());
								if (refLicResult.getSuccess()) {
									refLicList = refLicResult.getOutput();
									if (refLicList != null) {
										for (var lpIndex in refLicList) {
											thisLP = refLicList[lpIndex];  // licenseScriptModel
											thisLicType = "" + thisLP.getLicenseType();
											thisLicNum = "" + thisLP.getStateLicense();
											if ("New Hauler".equals(thisLicType)) {
												logDebug("Removing this LP"); 
												var clb = aa.proxyInvoker.newInstance("com.accela.pa.people.license.ContractorLicenseBusiness").getOutput();
												clb.deleteContractorLicense(thisPU.getUserSeqNum(), thisLicType, aa.getServiceProviderCode(), thisLP.getLicSeqNbr());											
											}
										}
									}
								}
							}
						}
					}				
				}
			}
		}
	}
}
function removeNewHaulerLP2(pPublicUserID){
//removes license "Hauler" from the public user account
//ex: removeNewHaulerLP2(publicUserID) or removeNewHaulerLP2("PUBLICUSER13")
//This version is not dependent on contacts.
//Created 06/08/2018, ghess

try {
	//aa.print("Inside removeNewHaulerLP2()...");
	if (pPublicUserID == "") {pPublicUserID = publicUserID;}
	
	var returnStatus = false;
	var publicUserModelResult = aa.publicUser.getPublicUserByPUser(pPublicUserID);
	//aa.print("publicUserModelResult = " + publicUserModelResult);
	
	if (!publicUserModelResult.getSuccess() || !publicUserModelResult.getOutput())  {
		logDebug("**WARNING** couldn't find public user " + publicUser + " " + publicUserModelResult.getErrorMessage());
		//aa.print("**WARNING** couldn't find public user " + publicUser + " " + publicUserModelResult.getErrorMessage());
	} else {
		var pubUserModel = publicUserModelResult.getOutput();
		//objectExplore1(pubUserModel);
		var pubUserSeqNum = pubUserModel.getUserSeqNum()
		//aa.print("pubUserSeqNum = " + pubUserSeqNum);
		
		//var userId = pubUserModel.getUserID();
		//aa.print("userId = " + userId);

		refLicResult = aa.licenseScript.getRefLicProfByOnlineUser("" + pubUserSeqNum);
		if (refLicResult.getSuccess()) {
			refLicList = refLicResult.getOutput();
			
			if (refLicList != null) {
				for (var lpIndex in refLicList) {
					thisLP = refLicList[lpIndex];  // licenseScriptModel
					thisLicType = "" + thisLP.getLicenseType();
					thisLicNum = "" + thisLP.getStateLicense();
					//aa.print("thisLP = " + thisLP);
					//aa.print("thisLicType = " + thisLicType);
					//aa.print("thisLicNum = " + thisLicNum);
					
					if ("New Hauler".equals(thisLicType)) {
						logDebug("Removing this LP: " + thisLicType); 
						//aa.print("Removing this LP: " + thisLicType); 
						var clb = aa.proxyInvoker.newInstance("com.accela.pa.people.license.ContractorLicenseBusiness").getOutput();
						clb.deleteContractorLicense(pubUserSeqNum, thisLicType, aa.getServiceProviderCode(), thisLP.getLicSeqNbr());
						returnStatus = true;				
					}
				}
			}
		}
	}
	return returnStatus;

}
catch (err) {
	logDebug("A JavaScript Error occurred: function removeNewHaulerLP2: " + err.message);
	//aa.print("A JavaScript Error occurred: function removeNewHaulerLP2: " + err.message);
}
}

function runReportASync(reportTemplate, vRParams) {

	var vChangeReportName = "";
	var vAsyncScript = "RUNREPORTASYNC";
	var envParameters = aa.util.newHashMap();

	//Change Report Name Requested
	if (arguments.length > 3) {
					vChangeReportName = arguments[2]; // use provided report name
	}

	//Save variables to the hash table and call runReportASync script. This allows for the email to contain an ACA deep link for the document
	envParameters.put("reportTemplate", reportTemplate);
	envParameters.put("vRParams", vRParams);
	envParameters.put("vChangeReportName", vChangeReportName);
	envParameters.put("CapId", capId);

	//Start modification to support batch script
	var vEvntTyp = aa.env.getValue("eventType");
	if (vEvntTyp == "Batch Process") {
					aa.env.setValue("reportTemplate", reportTemplate);
					aa.env.setValue("vRParams", vRParams);
					aa.env.setValue("vChangeReportName", vChangeReportName);
					aa.env.setValue("CapId", capId);             
					aa.includeScript(vAsyncScript);
	}
	else {
					//call runReportASync script
					logDebug("Attempting to run: " + vAsyncScript);
					aa.runAsyncScript(vAsyncScript, envParameters);
	}
	//End modification to support batch script

	return true;
}

function runReportAsyncAttach(itemCapId, aaReportName) {
	// optional parameters are report parameter pairs
	// for example: runReportAttach(capId,"ReportName","altid",capId.getCustomID(),"months","12");

	var reportName = aaReportName;
	reportResult = aa.reportManager.getReportInfoModelByName(reportName);
	if (!reportResult.getSuccess()) {
		logDebug("**WARNING** couldn't load report " + reportName + " " + reportResult.getErrorMessage());
		return false;
	}
	var report = reportResult.getOutput();
	var itemCap = aa.cap.getCap(itemCapId).getOutput();
	appTypeResult = itemCap.getCapType();
	appTypeString = appTypeResult.toString();
	appTypeArray = appTypeString.split("/");

	report.setModule(appTypeArray[0]);
	report.setCapId(itemCapId.getID1() + "-" + itemCapId.getID2() + "-" + itemCapId.getID3());
	report.getEDMSEntityIdModel().setAltId(itemCapId.getCustomID());

	var parameters = aa.util.newHashMap();
	for (var i = 2; i < arguments.length; i = i + 2) {
		parameters.put(arguments[i], arguments[i + 1]);
		logDebug("Report parameter: " + arguments[i] + " = " + arguments[i + 1]);
	}
	report.setReportParameters(parameters);
	var permit = aa.reportManager.hasPermission(reportName, 'ADMIN');

	if (permit.getOutput().booleanValue()) {
		//var scriptName = "RUNREPORTATTACHASYNC";
		var scriptName = "RUNREPORTANDSENDASYNC";
		var envParameters = aa.util.newHashMap();
		envParameters.put("report", report);
		
		envParameters.put("ReportName",reportName);
		envParameters.put("ReportParameters",parameters);
		envParameters.put("Module",module);
		envParameters.put("CustomCapId",itemCapIDString);
		envParameters.put("CapID",itemCap);
		envParameters.put("ReportUser",currentUserID);
		envParameters.put("ServProvCode",servProvCode);

		envParameters.put("SaveReport","true");
		envParameters.put("SendEmail","false");	

		aa.runAsyncScript(scriptName, envParameters);

		//var reportResult = aa.reportManager.getReportResult(report);
		logDebug("Report " + aaReportName + " has been run async for " + itemCapId.getCustomID());
	} else
		logDebug("No permission to report: " + reportName + " for user: " + currentUserID);
}

function SendNotificationToCapContacts(pEmailTemplate) {
try {
	// #1 : build variables
	// assumes capId
	var capTypeAlias = aa.cap.getCapTypeModelByCapID(capId).getOutput().getAlias();
	var params = aa.util.newHashtable();
	addParameter(params, "$$recNmbr$$", capIDString);
	addParameter(params, "$$CAPNAME$$", capName);
	
	addParameter(params, "$$recId$$", capIDString);
	addParameter(params, "$$altId$$", capIDString);
	addParameter(params, "$$appId$$", capIDString.substr(0,10));
	addParameter(params, "$$recType$$", capTypeAlias);
	addParameter(params, "$$recName$$", capName);
	addParameter(params, "$$businessName$$", capName);
	addParameter(params, "$$taskStatus$$", wfStatus);

	// #2 : retrieve contacts to send emails
	var contArr = new Array();
	contArr = getContactArray(capId);
	
	// Get email addresses
	var contEmails = new Array();
	for (x in contArr) {
		contEmails.push(contArr[x]["email"]);
		//aa.print("Adding to array: " + contArr[x]["email"]);
	}
	
	// Remove duplicates
	contEmails.sort();
	var val = 1;
	//aa.print("contEmails.length = " + contEmails.length);
	while (val < contEmails.length){
		//aa.print("Considering duplicate email: " + contEmails[val]);
		if(contEmails[val] == null || contEmails[val].equals(contEmails[val-1])){
			//aa.print("Deleting email: " + contEmails[val]);
			contEmails.splice(val,1);
			val = val - 1;
		}
		val++;
	}
 
	for (x in contEmails) {
		toEmail = contEmails[x];			
		// Grab notification template information
		var tmpl = aa.communication.getNotificationTemplate(pEmailTemplate).getOutput();
		var ebody = tmpl.getEmailTemplateModel().getContentText();
		var esub = tmpl.getEmailTemplateModel().getTitle();
		//var efrom = tmpl.getEmailTemplateModel().getFrom();
		var efrom = sysFromEmail;
		// send email notice
		sendNotification(efrom, toEmail, "", pEmailTemplate, params, null);
	}
}
catch (err) {
    logDebug("A JavaScript Error occurred: function SendNotificationToCapContacts(): " + err.message);
}
}
function sendReportInThread(itemCap,itemCapIDString,reportName,reportParamters,module,reportUser,emailFrom,emailTo,emailCC,emailSubject,emailContent,saveReport,sendEmail) {
try{
	var scriptName = "RUNREPORTANDSENDASYNC";

	//aa.print("Inside function sendReportInThread()...");
	//aa.print("itemCap = " + itemCap);
	//aa.print("itemCapIDString = " + itemCapIDString);
	//aa.print("reportName = " + reportName);
	//aa.print("reportParamters = " +reportParamters );
	//aa.print("module = " + module);
	//aa.print("reportUser = " + reportUser);
	//aa.print("emailFrom = " + emailFrom);
	//aa.print("emailTo = " + emailTo);
	//aa.print("emailCC = " + emailCC);
	//aa.print("emailSubject = " + emailSubject);
	//aa.print("emailContent = " + emailContent);
	//aa.print("saveReport = " + saveReport);
	aa.print("sendEmail = " + sendEmail);

	var envParameters = aa.util.newHashMap();
	envParameters.put("ReportName",reportName); //ok
	envParameters.put("ReportParameters",reportParamters); //ok
	envParameters.put("Module",module); //ok
	envParameters.put("CustomCapId",itemCapIDString); //ok
	envParameters.put("CapID",itemCap); //ok
	envParameters.put("ReportUser",currentUserID); //ok
	envParameters.put("ServProvCode",servProvCode);
	envParameters.put("ErrorEmailTo", ""); //ok
	envParameters.put("DebugEmailTo", ""); //ok
	envParameters.put("EmailFrom",emailFrom); //ok
	envParameters.put("EmailTo", emailTo); //ok
	envParameters.put("EmailCC", emailCC); //ok
	envParameters.put("EmailSubject",emailSubject);
	envParameters.put("EmailContent",emailContent);
	
	//envParameters.put("EmailTemplate");//!!
	//envParameters.put("EmailParameters");//!!

	if(saveReport==false)
		envParameters.put("SaveReport","false");
	else
		envParameters.put("SaveReport","true");
	if(sendEmail==false)
		envParameters.put("SendEmail","false");	
	else
		envParameters.put("SendEmail","true");
		
	aa.runAsyncScript(scriptName, envParameters);

}
catch (err) {
	aa.print("A JavaScript Error occurred: function sendReportInThread(): " + err.message);
}
}

function updateAuditRecId(parentAltId, aCapId) {
try{
// This updates the Alt Id of a CAP object, presuming the Finance Audit record type
// The alt Id is created by stripping the base record id (Application record id) from the Audit's parent (i.e. PER-18-001)
// obtain the last Audit record number from a custom field on the project parent Application record (i.e. 2)
// increment that number, append to the base record id to create the Audit alt id (i.e. PER-18-001-A003)
// and update the audit record count on the project parent (i.e. 3)
//
// Input Parameters:
//	parentAltId - alt Id string of parent to Audit record
//	aCapId = capId object of Audit record

	//aa.print("Inside updateAuditRecId...");
	//aa.print("parentAltId = " + parentAltId);
	
	var AuditNumberField = "Number of Audits";
	var recProjParentId = ""
	var newAuditId = "";
	
	// Get the project parent (Application Record)
	appRecAltId = parentAltId.substr(0,10);
	//aa.print("appRecAltId = " + appRecAltId);
	
	var ltresult = aa.cap.getCapID(appRecAltId);
	 if (ltresult.getSuccess()) {
  		recProjParentId = ltresult.getOutput();

		//Create the new Audit record alt id
		//aa.print("Field: " + AuditNumberField + " = " + getAppSpecific(AuditNumberField,recProjParentId));
		var auditField = getAppSpecific(AuditNumberField,recProjParentId);
		if(auditField == null) auditField = 0;
		var auditNum = parseInt(auditField);
		//aa.print("auditNum = " + auditNum);
		
		if (auditNum<=999) {
			auditNum += 1;
			newAuditId = appRecAltId + "-A" + ("00"+auditNum).slice(-3);
			//aa.print("Updated auditNum = " + auditNum);
			
			//Update Audit record alt id
			var updateResult = aa.cap.updateCapAltID(aCapId, newAuditId);	

			if (updateResult.getSuccess()) {
				logDebug("Updated Audit record AltId to " + newAuditId + ".");

				//Update Audit record count
				//aa.print("newAuditId = " + newAuditId);
				editAppSpecific(AuditNumberField,auditNum,recProjParentId);
			}
			else {
				logDebug("** ERROR: Failed to update the AltID for " + aCapId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
			}
		}
	} else {
		logDebug("Error occurred: function updateAuditRecId(): Could not find Application parent for Audit record.");
	}
	
	return newAuditId;
}
catch (err) {
	logDebug("A JavaScript Error occurred: function updateAuditRecId(): " + err.message);
}
} 

function updateChildAltID(pcapId, ccapId, pRecType, suffix) {
/*---------------------------------------------------------------------------------------------------------/
| Function Intent: 
|	This function is designed to update the AltId (b1permit.b1_alt_id) of an child record (ccapId).
|	The new AltId will be created using the AltId of its parent record (pcapId) plus the suffix variable
|	provided. Finally the end of the new id will be the number of child records of that record type.
|
| Example:
|	Parent AltId:	499-12-67872
|	Child AltId:	499-12-67872-ELEC-01
|			499-12-67872-ELEC-02
|			499-12-67872-ELEC-03
|
| Returns:
|	Outcome		Description					Return	Type
|	Success:	New AltID of Childrecord	AltID	String
|	Failure:	Error						null	null
|
| Call Example:
|	updateChildAltID(pcapId, ccapId, "-ELEC-");	
|
| 10/05/2017 - GHess
|	Version 1 Created for LA Sanitation
|	Added parameter pRecType
|
| Required paramaters in order:
|	pcapId - capId model of the parent record
|	ccapId - capId model of the child record
|	suffix - string that will be appended to the end of the parent AltId (ie. "-ELEC-")
|
| Optional paramaters:
|	trimLen - number to identify the last digit of the parent cap AltID to keep
| Example: 
|	Call: updateChildAltID(pcapId, ccapId, "-AMD");
|	Parent AltId:	PW16-00005-G02
|	Child AltId:	PW16-00005-G02-AMD01	
|	Call: updateChildAltID(pcapId, ccapId, "-AMD", 11);
|	Parent AltId:	PW16-00005-G02
|	Child AltId:	PW16-00005-AMD01	
/----------------------------------------------------------------------------------------------------------*/
	var p_AltId = pcapId.getCustomID();
	//aa.print("AltID = " + p_AltId);
	
	if (arguments.length > 4) { 
		// trim p_AltId to length specified in arguments
 		var trimLen = parseInt(arguments[3],10); 
 		p_AltId = p_AltId.substring(0,trimLen);
 	}
	
	var c_AltId = ccapId.getCustomID();
	var c_cap = aa.cap.getCap(ccapId).getOutput();
	var c_appTypeResult = c_cap.getCapType();
	var c_appTypeString = c_appTypeResult.toString();
	var c_appTypeArray = c_appTypeString.split("/");
	
	//Get the number of child records by type "Sanitation/AB939/Enforcement/NA"
	var totChildren = getChildren(pRecType,pcapId); 
	if (totChildren === null || totChildren.length === 0)
		{logDebug( "** ERROR: getChildren function found no children"); return null ; }
	
	//Set the numeric suffix of the new AltId number to the actual number of child records that exists for the type.
	//var totalFound = totChildren.length;
	var totalFound = 0;
	for (x in totChildren)
	{
		//Check for any EST records, don't count
		if (totChildren[x].getCustomID().indexOf("TMP")<0)
		{totalFound = totalFound + 1;}
	}
	//aa.print("totalFound = " + totalFound);

	//Increment so new id starts at next number
	//totalFound = totalFound + 1;
 	strAmendNumber = totalFound + "";
 	//When using the clone feature multiple records can be created at the same time. When this happens the AltIds of the
 	//children records are not set. To correctly set the AltIds we need to start with the last number and work backwards.
 	//This ensures all the new child records receives a unique AltId.
	var i=0;
 	for (i=0;i<=totChildren.length;i++) 
 	{
		//Add leading 0 if single digit
		if (totalFound < 10) {strAmendNumber = "0" + strAmendNumber;}
		if (totalFound < 100) {strAmendNumber = "0" + strAmendNumber;}
		var newAltId = p_AltId + suffix + strAmendNumber;

		//aa.print("Here: " + newAltId);
		var updateResult = aa.cap.updateCapAltID(ccapId, newAltId);	

		if (updateResult.getSuccess()) {
			logDebug("Updated child record AltId to " + newAltId + ".");
			break;
		}
		else {
			if (i == totalFound) {
				logDebug("** ERROR: Failed to update the AltID for " + c_AltId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
				return null;	
			}
			//Might be duplicate because of multiple clones, try the next lower number
			totalFound = totChildren.length - (1+i);
			//Check for negitive. 
			if (totalFound < 0) {
				logDebug( "** ERROR: Number used for AltID would be less than 0. Failed to update the AltID for " + c_AltId + ". "); 
				return null ; 
			}
			//logDebug("** Attempting the next number: " + totalFound + ".");
		}
	}
	return newAltId;
}

function updateContactAddressFromAddressType(itemCap, pContactType, pAddressType)
{
// This populates the address fields on the contact from the designated address type.
// This was created for reports that access the contact address fields.
// Parameters:
//		itemCap - capId
//		pContactType - Contact type to be updated, find the first one
//		pAddressType - address type from which to transfer, finds first one
// Returns true if update occurs.
// Created 06/05/2018, ghess

try{

	//aa.print("Inside updateHaulerAddress...");

    var updateSuccess = false;
	var capContactArray = new Array();
    var cArray = new Array();
 
	var capContactResult = aa.people.getCapContactByCapID(itemCap);
	//aa.print("capContactResult.getSuccess() = " + capContactResult.getSuccess());
	if (capContactResult.getSuccess()) {
		var capContactArray = capContactResult.getOutput();
	}

    if (capContactArray) {
        for (var yy in capContactArray) {
			//aa.print("Found: " + capContactArray[yy].getPeople().contactType);
            if (capContactArray[yy].getPeople().contactType == pContactType) {
				//aa.print("Found contact type: " + pContactType);
                cArray.push(new contactObj(capContactArray[yy]));
            }
        }
    }
    //aa.print("getContactObj returned " + cArray.length + " contactObj(s)");
 
	var targetPeoples = cArray;
	//aa.print("targetPeoples = " + targetPeoples);

	var newAddrLine1 = "";
	var newAddrCity = "";
	var newAddrState = "";
	var newAddrZip = "";

	for (var loopk in targetPeoples)  {
		var targetContact = targetPeoples[loopk];

		for(addr in targetContact.addresses) {
			haulerAddress = targetContact.addresses[addr]
			//aa.print("addressType = " + haulerAddress.addressType);
			if (haulerAddress.addressType == pAddressType){
				//aa.print("haulerAddress.addressLine1: " + haulerAddress.addressLine1 );
				//aa.print("haulerAddress.city: " + haulerAddress.city);
				//aa.print("haulerAddress.state: " + haulerAddress.state);
				//aa.print("haulerAddress.zip: " + haulerAddress.zip);
				newAddrLine1 = haulerAddress.addressLine1;
				newAddrCity = haulerAddress.city;
				newAddrState = haulerAddress.state;
				newAddrZip = haulerAddress.zip;
				break;
			}
		}

		//myResult = targetContact.people.getCompactAddress().getAddressLine1();
		//aa.print(" myResult = " + myResult); 
		
		if (newAddrLine1 != "") {
			targetContact.people.getCompactAddress().setAddressLine1(newAddrLine1);
			targetContact.people.getCompactAddress().setCity(newAddrCity);
			targetContact.people.getCompactAddress().setState(newAddrState);
			targetContact.people.getCompactAddress().setZip(newAddrZip);
			targetContact.save();
			updateSuccess = true;
			logDebug("Saved contact address data");
			break;
		}
	}
	return updateSuccess;
}
catch (err) {
    logDebug("A JavaScript Error occurred: function updateContactAddressFromAddressType(): " + err.message);
	logDebug(err.stack);
	}
}

function updateContactsByType(pFromCapId, pToCapId)
{
	//Script #134 - see SharePoint entry for requirements
	//Copies contacts from pFromCapId to pToCapId
	//	actions dependent on contact type
	//	returns number of contacts copied or false
	//Last Update: 06/20/2019:17:30 - based on new requirements
	
try{
	if (pToCapId==null)
		var vToCapId = capId;
	else
		var vToCapId = pToCapId;
	
	var somethingWrong = false;
	var copied = 0;
	var debugThis = false;

	var capFromContactResult = aa.people.getCapContactByCapID(pFromCapId);
	if (capFromContactResult.getSuccess())
	{
		var FromContacts = capFromContactResult.getOutput();
	} else {
		somethingWrong = true;
		resultMessage = capFromContactResult.getErrorMessage()
		if(debugThis) aa.print("*Trouble getting From Contacts");
	}

	var capToContactResult = aa.people.getCapContactByCapID(pToCapId);
	if (capToContactResult.getSuccess())
	{
		var ToContacts = capToContactResult.getOutput();
	} else {
		somethingWrong = true;
		resultMessage = capToContactResult.getErrorMessage()
		if(debugThis) aa.print("Trouble getting To Contacts");
	}

	if (somethingWrong)
	{
		logMessage("**ERROR: Failed to get contacts: " + resultMessage); 
		if(debugThis) aa.print("**ERROR: Failed to get contacts: " + resultMessage);
		return false; 
	}
	//set for issue with I18NModel
	com.accela.aa.util.WebThreadLocal.setServiceProviderCode("LASAN");

	var deletedBusinessPresidents = false;
	var deletedHaulers = false;
	var deletedMainContacts = false;
	//var addedMainContact = false;
	
	
	for (ff in FromContacts)
	{
		//objectExplore1(FromContacts[yy].getCapContactModel());
		thisFromContact = FromContacts[ff].getCapContactModel();
		if(debugThis) {
			aa.print("**************************************************************");
			aa.print("thisFromContact.getContactType() = " + thisFromContact.getContactType());
			aa.print("thisFromContact.getContactSeqNumber() = " + thisFromContact.getContactSeqNumber());
			aa.print("thisFromContact.getRefContactNumber() = " + thisFromContact.getRefContactNumber());
			aa.print("thisFromContact.getFirstName() = " + thisFromContact.getFirstName());
			aa.print("thisFromContact.getLastName() = " + thisFromContact.getLastName());
			aa.print("thisFromContact.getBusinessName() = " + thisFromContact.getBusinessName());
			aa.print("");
			//objectExplore1(thisFromContact);
		}

		if (thisFromContact.getContactType() == "Hauler")
		{
			if(debugThis) aa.print("Looking for " + thisFromContact.getContactType());
			
			// First match, clear out all existing contacts. Next match, do not need to do again
			if ( !deletedHaulers ) 
			{
				for (yy in ToContacts)
				{
					thisToContact = ToContacts[yy].getCapContactModel();
					if(debugThis) {
						aa.print("");
						aa.print("thisToContact.getContactType() = " + thisToContact.getContactType());
						aa.print("thisToContact.getContactSeqNumber() = " + thisToContact.getContactSeqNumber());
						aa.print("thisToContact.getRefContactNumber() = " + thisToContact.getRefContactNumber());
						aa.print("thisToContact.getFirstName() = " + thisToContact.getFirstName());
						aa.print("thisToContact.getLastName() = " + thisToContact.getLastName());
						aa.print("thisToContact.getBusinessName() = " + thisToContact.getBusinessName());
						aa.print("");
					}
					
					if (thisToContact.getContactType() == thisFromContact.getContactType())
					{
						if(debugThis) aa.print("Contact Found: " + thisFromContact.getContactType());
						if(debugThis) aa.print("Deleting Contact: " + thisToContact.getContactSeqNumber());
						
						var removeResult = aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
						if (removeResult.getSuccess()) {
							if(debugThis) aa.print("Contact removed");
						} else {
							aa.print("Error removing contact: " + removeResult.getErrorType() + ": " + removeResult.getErrorMessage());
 						}
						//objectExplore1(aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber()));

						deletedHaulers = true;
					} 
				}
			}
			
			// add Contact 
			if(debugThis) aa.print("Adding contact: " + thisFromContact.getContactSeqNumber());
			if(debugThis) aa.print("");
			
			var newContact = FromContacts[ff].getCapContactModel();
			newContact.setCapID(vToCapId);
			aa.people.createCapContact(newContact);
			copied++;
			logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
			
		} else {
			if (thisFromContact.getContactType() == "Main Contact")
			{
				if(debugThis) aa.print("Looking for " + thisFromContact.getContactType());
				
				// First match, clear out all existing contacts. Next match, do not need to do again
				if ( !deletedMainContacts ) 
				{
					for (yy in ToContacts)
					{
						thisToContact = ToContacts[yy].getCapContactModel();
						if(debugThis) {
							aa.print("");
							aa.print("thisToContact.getContactType() = " + thisToContact.getContactType());
							aa.print("thisToContact.getContactSeqNumber() = " + thisToContact.getContactSeqNumber());
							aa.print("thisToContact.getRefContactNumber() = " + thisToContact.getRefContactNumber());
							aa.print("thisToContact.getFirstName() = " + thisToContact.getFirstName());
							aa.print("thisToContact.getLastName() = " + thisToContact.getLastName());
							aa.print("thisToContact.getBusinessName() = " + thisToContact.getBusinessName());
							aa.print("");
						}
						
						if (thisToContact.getContactType() == thisFromContact.getContactType())
						{
							if(debugThis) aa.print("Contact Found: " + thisFromContact.getContactType());
							if(debugThis) aa.print("Deleting Contact: " + thisToContact.getContactSeqNumber());
							
							//aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
							var removeResult = aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
							if (removeResult.getSuccess()) {
								if(debugThis) aa.print("Contact removed");
							} else {
								aa.print("Error removing contact: " + removeResult.getErrorType() + ": " + removeResult.getErrorMessage());
							}

							deletedMainContacts = true;
						} 
					}
				}
				// add Main Contact - only first one (there shouldn't be multiples)
				//if (!addedMainContact)
				//{
					if(debugThis) aa.print("Adding contact: " + thisFromContact.getContactSeqNumber());
					if(debugThis) aa.print("");
					
					var newContact = FromContacts[ff].getCapContactModel();
					newContact.setCapID(vToCapId);
					aa.people.createCapContact(newContact);
					copied++;
					logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
					//addedMainContact = true;
				//}
				
			} else {
				if (thisFromContact.getContactType() == "Business President")
				{
					if(debugThis) aa.print("Looking for Business President");
					
					// First match, clear out all existing contacts. Next match, do not need to do again
					if ( !deletedBusinessPresidents ) 
					{
						for (yy in ToContacts)
						{
							thisToContact = ToContacts[yy].getCapContactModel();
							if(debugThis) {
								aa.print("");
								aa.print("thisToContact.getContactType() = " + thisToContact.getContactType());
								aa.print("thisToContact.getContactSeqNumber() = " + thisToContact.getContactSeqNumber());
								aa.print("thisToContact.getRefContactNumber() = " + thisToContact.getRefContactNumber());
								aa.print("thisToContact.getFirstName() = " + thisToContact.getFirstName());
								aa.print("thisToContact.getLastName() = " + thisToContact.getLastName());
								aa.print("thisToContact.getBusinessName() = " + thisToContact.getBusinessName());
								aa.print("");
							}
							
							if (thisToContact.getContactType() == "Business President")
							{
								if(debugThis) aa.print("Business President Found");
								if(debugThis) aa.print("Deleting Business President: " + thisToContact.getContactSeqNumber());
								
								//aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
								var removeResult = aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
								if (removeResult.getSuccess()) {
									if(debugThis) aa.print("Contact removed");
								} else {
									aa.print("Error removing contact: " + removeResult.getErrorType() + ": " + removeResult.getErrorMessage());
								}

								deletedBusinessPresidents = true;
							} 
						}
					}
					// add all Business Presidents
					if(debugThis) aa.print("Adding contact: " + thisFromContact.getContactSeqNumber());
					if(debugThis) aa.print("");
					
					var newContact = FromContacts[ff].getCapContactModel();
					newContact.setCapID(vToCapId);
					aa.people.createCapContact(newContact);
					copied++;
					logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
					
				} else {
					if (thisFromContact.getContactType() == "Hauler DBA")
					{
						if(debugThis) aa.print("Looking for Hauler DBA");

						var organizationFound = false;
						for (yy in ToContacts)
						{
							thisToContact = ToContacts[yy].getCapContactModel();
							if(debugThis) {
								aa.print("");
								aa.print("thisToContact.getContactType() = " + thisToContact.getContactType());
								aa.print("thisToContact.getContactSeqNumber() = " + thisToContact.getContactSeqNumber());
								aa.print("thisToContact.getFirstName() = " + thisToContact.getFirstName());
								aa.print("thisToContact.getLastName() = " + thisToContact.getLastName());
								aa.print("thisToContact.getBusinessName() = " + thisToContact.getBusinessName());
								aa.print("");
							}
							
							if (thisToContact.getContactType() == "Hauler DBA")
							{
								if(debugThis) aa.print("Hauler DBA Found");

								// if match then set matchFound
								if ((thisToContact.getBusinessName() != null && thisFromContact.getBusinessName() != null && thisToContact.getBusinessName().toUpperCase() == thisFromContact.getBusinessName().toUpperCase()) ||
								    (thisToContact.getFirstName() != null && thisFromContact.getFirstName() != null && thisToContact.getFirstName().toUpperCase() == thisFromContact.getFirstName().toUpperCase() && 
									thisToContact.getLastName() != null && thisFromContact.getLastName() != null && thisToContact.getLastName().toUpperCase() == thisFromContact.getLastName().toUpperCase()))
								{
									organizationFound = true;
									if(debugThis) aa.print("Found a match: " + thisToContact.getContactSeqNumber());
								}
								// if not a match then move on
							} 
						}
						// if no matches then copy/add 
						if ( !organizationFound ) 
						{
								if(debugThis) aa.print("Adding contact: " + thisFromContact.getContactSeqNumber());
								if(debugThis) aa.print("");
								
								var newContact = FromContacts[ff].getCapContactModel();
								newContact.setCapID(vToCapId);
								aa.people.createCapContact(newContact);
								copied++;
								logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
						}
					
					} else {
						if(debugThis) aa.print("Something else found: " + thisFromContact.getContactType());
						
						var contactFound = false;
						
						for (yy in ToContacts)
						{
							thisToContact = ToContacts[yy].getCapContactModel();
							if(debugThis) {
								aa.print("");
								aa.print("thisToContact.getContactType() = " + thisToContact.getContactType());
								aa.print("thisToContact.getContactSeqNumber() = " + thisToContact.getContactSeqNumber());
								aa.print("thisToContact.getRefContactNumber() = " + thisToContact.getRefContactNumber());
								aa.print("thisToContact.getFirstName() = " + thisToContact.getFirstName());
								aa.print("thisToContact.getLastName() = " + thisToContact.getLastName());
								aa.print("thisToContact.getBusinessName() = " + thisToContact.getBusinessName());
								aa.print("");
							}
							
							if (thisToContact.getContactType() == thisFromContact.getContactType())
							{
								if(debugThis) aa.print(thisFromContact.getContactType() + " Found");
								
								if ((thisToContact.getBusinessName() != null && thisFromContact.getBusinessName() != null && thisToContact.getBusinessName().toUpperCase() == thisFromContact.getBusinessName().toUpperCase()) ||
								    (thisToContact.getFirstName() != null && thisFromContact.getFirstName() != null && thisToContact.getFirstName().toUpperCase() == thisFromContact.getFirstName().toUpperCase() && 
									thisToContact.getLastName() != null && thisFromContact.getLastName() != null && thisToContact.getLastName().toUpperCase() == thisFromContact.getLastName().toUpperCase()))
								{
									contactFound = true;
									
									if(debugThis) aa.print("Replacing contact: " + thisToContact.getContactSeqNumber() + " with " + thisFromContact.getContactSeqNumber());
									if(debugThis) aa.print("");
									
									// Remove the existing
									//aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
									var removeResult = aa.people.removeCapContact(pToCapId, thisToContact.getContactSeqNumber());
									if (removeResult.getSuccess()) {
										if(debugThis) aa.print("Contact removed");
									} else {
										aa.print("Error removing contact: " + removeResult.getErrorType() + ": " + removeResult.getErrorMessage());
									}

									// add the replacement
									var newContact = FromContacts[ff].getCapContactModel();
									newContact.setCapID(vToCapId);
									aa.people.createCapContact(newContact);
									copied++;
									logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
								}
							} 
						}
						// if no matches then copy/add 
						if ( !contactFound ) 
						{
								if(debugThis) aa.print("Adding contact: " + thisFromContact.getContactSeqNumber());
								if(debugThis) aa.print("");
								
								var newContact = FromContacts[ff].getCapContactModel();
								newContact.setCapID(vToCapId);
								aa.people.createCapContact(newContact);
								copied++;
								logDebug("Copied contact from "+pFromCapId.getCustomID()+" to "+pToCapId.getCustomID());
						}
						
					}
				}
			}
		}
	}
	
return copied;
}
catch (err) {
	logDebug("A JavaScript Error occurred: function updateContactsByType(): " + err.message);
	if(debugThis) aa.print("A JavaScript Error occurred: function updateContactsByType(): " + err.message);
}
}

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
function copyASITablesIgnore(pFromCapId, pToCapId) {
	// Function dependencies on addASITable()
	// par3 is optional 0 based string array of table to ignore
	var itemCap = pFromCapId;

	var gm = aa.appSpecificTableScript.getAppSpecificTableGroupModel(itemCap).getOutput();
	var ta = gm.getTablesArray()
		var tai = ta.iterator();
	var tableArr = new Array();
	var ignoreArr = new Array();
	var limitCopy = false;
	if (arguments.length > 2) {
		ignoreArr = arguments[2].split(",");
		if(ignoreArr != null)
			{limitCopy = true;}
	}
	if (arguments.length > 3) {
		ignoreColumnStr = arguments[3];
	}
	while (tai.hasNext()) {
		var tsm = tai.next();

		var tempObject = new Array();
		var tempArray = new Array();
		var tn = tsm.getTableName() + "";
		var numrows = 0;

		//Check list
		if (limitCopy) {
			var ignore = false;
			for (var i = 0; i < ignoreArr.length; i++)
				if (ignoreArr[i] == tn) {
					ignore = true;
					break;
				}
			if (ignore)
				continue;
		}
		if (!tsm.rowIndex.isEmpty()) {
			var tsmfldi = tsm.getTableField().iterator();
			var tsmcoli = tsm.getColumns().iterator();
			var readOnlyi = tsm.getAppSpecificTableModel().getReadonlyField().iterator(); // get Readonly filed
			var numrows = 1;
			while (tsmfldi.hasNext()) // cycle through fields
			{
				if (!tsmcoli.hasNext() ) // cycle through columns
				{
					var tsmcoli = tsm.getColumns().iterator();
					tempArray.push(tempObject); // end of record
					var tempObject = new Array(); // clear the temp obj
					numrows++;
				}
				var tcol = tsmcoli.next();
				var tval = tsmfldi.next();

				var readOnly = 'N';
				if (readOnlyi.hasNext()) {
					readOnly = readOnlyi.next();
				}
				if(ignoreColumnStr.indexOf(tcol.getColumnName()) == -1){
					var fieldInfo = new asiTableValObj(tcol.getColumnName(), tval, readOnly);
					tempObject[tcol.getColumnName()] = fieldInfo;
					//tempObject[tcol.getColumnName()] = tval;
				}
				else{
					var fieldInfo = new asiTableValObj(tcol.getColumnName(), null, readOnly);
					tempObject[tcol.getColumnName()] = fieldInfo;	
					
				}
			}

			tempArray.push(tempObject); // end of record
		}

		addASITable(tn, tempArray, pToCapId);
		logDebug("ASI Table Array : " + tn + " (" + numrows + " Rows)");
	}
}
function getPeople(capId)
{
	capPeopleArr = null;
	var s_result = aa.people.getCapContactByCapID(capId);
	if(s_result.getSuccess())
	{
		capPeopleArr = s_result.getOutput();
		if(capPeopleArr != null || capPeopleArr.length > 0)
		{
			for (loopk in capPeopleArr)	
			{
				var capContactScriptModel = capPeopleArr[loopk];
				var capContactModel = capContactScriptModel.getCapContactModel();
				var peopleModel = capContactScriptModel.getPeople();
				var contactAddressrs = aa.address.getContactAddressListByCapContact(capContactModel);
				if (contactAddressrs.getSuccess())
				{
					var contactAddressModelArr = convertContactAddressModelArr(contactAddressrs.getOutput());
					peopleModel.setContactAddressList(contactAddressModelArr);    
				}
			}
		}
		else
		{
			aa.print("WARNING: no People on this CAP:" + capId);
			capPeopleArr = null;
		}
	}
	else
	{
		aa.print("ERROR: Failed to People: " + s_result.getErrorMessage());
		capPeopleArr = null;	
	}
	return capPeopleArr;
}
function sanFacilityAppRenewCopyFromParent(thisFacilityCapId, thisApplicationCapId)
{
	thisFacilityAltId = thisFacilityCapId.getCustomID();
// if no then create new renewal record

	//logDebug2("<br> <Font Color=Gray> No current Renewal records exist, creating Renewal Record");
	//var newCapID = createTempRecordLocal("Sanitation/Facilities/Application/NA","",thisFacilityCapId);
	//aa.cap.createAppHierarchy(thisFacilityCapId, newCapID);
	// call shared script to update the record from the facility
	// make shared later
	// Update ASI on 
	editAppSpecific("Parent Id",thisFacilityAltId,thisApplicationCapId)
	editAppSpecific("C&D Processing", getAppSpecific("C&D Processing",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("recycLA Certification", getAppSpecific("recycLA Certification",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Other", getAppSpecific("Other",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Renewal Due Date", getAppSpecific("Renewal Due Date",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Application Type", getAppSpecific("Application Type",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Property/Lot Zoning of the Facility", getAppSpecific("Property/Lot Zoning of the Facility",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Do you have a Permit or Certificate?", getAppSpecific("Do you have a Permit or Certificate?",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Type of Permit/Certificate", getAppSpecific("Type of Permit/Certificate",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Permit/Certificate Number", getAppSpecific("Permit/Certificate Number",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Waste Type(s) as permitted by Regulatory Agency", getAppSpecific("Waste Type(s) as permitted by Regulatory Agency",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Permitted maximum tons/cy per operating day/week/month", getAppSpecific("Permitted maximum tons/cy per operating day/week/month",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Units", getAppSpecific("Units",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Frequency", getAppSpecific("Frequency",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Current operational status", getAppSpecific("Current operational status",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Modifications", getAppSpecific("Modifications",thisFacilityCapId),thisApplicationCapId);
	editAppSpecific("Explanation of Modifications", getAppSpecific("Explanation of Modifications",thisFacilityCapId),thisApplicationCapId);
	copyASITablesIgnore(thisFacilityCapId,thisApplicationCapId,"CERTIFICATIONS,DETAILED REG COMPLIANCE INFO,FACILITY COMMUNICATION LOG","NA");
	// Set App Name from the facility
	var thisFacilityCap = aa.cap.getCap(thisFacilityCapId).getOutput();
	var thisFacilityCapModel = thisFacilityCap.getCapModel();
	var thisFacilityAppName = thisFacilityCapModel.getSpecialText();
	if(thisFacilityAppName != null){
		var thisNewRepCap = aa.cap.getCap(thisApplicationCapId).getOutput();
		var thisNewCapModel = thisNewRepCap.getCapModel()
		thisNewCapModel.setSpecialText(thisFacilityAppName)
		setNameResult = aa.cap.editCapByPK(thisNewCapModel)
	}
	/******************************************************************/
	// remove notifictions per comment in script 133 - lacey
	// added back in per Worris by phone 11:00 AM 11/14/2019
	// send email
	var allEmails = "";
	var contacts = getPeople(thisFacilityCapId);
	for (i in contacts) {
		var contact = contacts[i];
		var email = contact.getEmail();
		//var conType = contact.getContactType();
		var conType = contact.getCapContactModel().getPeople().getContactType();
		if (email != null && email != "" && matches(conType,"Applicant","Company")) {
			allEmails += email + ";";
			var params = aa.util.newHashtable();
			addParameter(params, "$$altID$$", thisFacilityAltId);					
			sendNotification(null, email, "", "LASAN_FACILITY_NEW_RENEWAL_RECORD", params, null, thisFacilityCapId);
		}
	}
	/********************************************************************/
	logDebug("<br> <Font Color=Red> Facility Record Renewal record " + thisApplicationCapId + " has been created for the current renewal period");
}