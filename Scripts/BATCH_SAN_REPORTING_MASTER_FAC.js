/*------------------------------------------------------------------------------------------------------/
| Program: 
| Client: LA Sanitation
| Batch Job: BATCH_SAN_REPORTING_MASTER_FAC
| Last Update: 10/15/2019, ghess - Added check for C&D from parent, consolidated date calculations
|              10/18/2019, ghess - commented out record status update to "Incomplete"
|              10/24/2019, ghess - added facility status checks "Application Under Review" and "Closed" and EST ids
|              10/29/2019, ghess - modified reporting dates, tested through 2021
|              10/30/2019, ghess - reversing previous status check, now only "Active"
|              12/09/2019, ghess - Only copying Reporting Contact contacts
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
|
| START: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
var testDate = new Date(2020,0,1); //(Year, month index zero based, day) //------------ Testing

var emailText = "";									// Set to true to see debug messages in email confirmation
var useAppSpecificGroupName = false;
var br = "<BR>";
/*------------------------------------------------------------------------------------------------------/
|
| END: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
| BEGIN Includes
/------------------------------------------------------------------------------------------------------*/
var SCRIPT_VERSION = 3.0;
var documentOnly = false
var useCustomScriptFile = false;  // if true, use Events->Custom Script, else use Events->Scripts->INCLUDES_CUSTOM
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
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", SA,useCustomScriptFile));
	eval(getScriptText("INCLUDES_ACCELA_GLOBALS", SA,useCustomScriptFile));
	eval(getScriptText(SAScript, SA));
} else {
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS",null,useCustomScriptFile));
	eval(getScriptText("INCLUDES_ACCELA_GLOBALS",null,useCustomScriptFile));
}

eval(getScriptText("INCLUDES_CUSTOM",null,useCustomScriptFile));

if (documentOnly) {
	doStandardChoiceActions(controlString, false, 0);
	aa.env.setValue("ScriptReturnCode", "0");
	aa.env.setValue("ScriptReturnMessage", "Documentation Successful.  No actions executed.");
	aa.abortScript();
}

var prefix = lookup("EMSE_VARIABLE_BRANCH_PREFIX", vEventName);

var controlFlagStdChoice = "EMSE_EXECUTE_OPTIONS";
var doStdChoices = true; // compatibility default
var doScripts = false;
var bzr = aa.bizDomain.getBizDomain(controlFlagStdChoice).getOutput().size() > 0;
if (bzr) {
	var bvr1 = aa.bizDomain.getBizDomainByValue(controlFlagStdChoice, "STD_CHOICE");
	doStdChoices = bvr1.getSuccess() && bvr1.getOutput().getAuditStatus() != "I";
	var bvr1 = aa.bizDomain.getBizDomainByValue(controlFlagStdChoice, "SCRIPT");
	doScripts = bvr1.getSuccess() && bvr1.getOutput().getAuditStatus() != "I";
}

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


/*----------------------------------------------------------------------------------------------------/
|
| Start: SCRIPT PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
showDebug = true
sysDate = aa.date.getCurrentDate();
var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(),sysDate.getDayOfMonth(),sysDate.getYear(),"");
batchJobResult = aa.batchJob.getJobID();
batchJobName = "" + aa.env.getValue("BatchJobName");
wfObjArray = null;
currentUserID = "ADMIN"
if (batchJobResult.getSuccess())
	{
	batchJobID = batchJobResult.getOutput();
	logDebug2("Batch Job " + batchJobName + " Job ID is " + batchJobID);
	}
else
	{logDebug2("Batch job ID not found " + batchJobResult.getErrorMessage());}
showDebug = false
 /*----------------------------------------------------------------------------------------------------/
|
| Start: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
var tToday = new Date();
logDebug2("<br> <Font Color=GRAY> Today is " + tToday);
var maxSeconds = 4.5 * 60;							// number of seconds allowed for batch processing, usually < 5*60
var startTime = startDate.getTime();			// Start timer
var systemUserObj = aa.person.getUser("ADMIN").getOutput();
var timeExpired = false;
/*----------------------------------------------------------------------------------------------------/
|
| End: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/


/*------------------------------------------------------------------------------------------------------/
| <===========Main=Loop================>
|
/-----------------------------------------------------------------------------------------------------*/


showDebug = true

if (!timeExpired) 
	{mainProcess()}

/*------------------------------------------------------------------------------------------------------/
| <===========END=Main=Loop================>
/-----------------------------------------------------------------------------------------------------*/


/*------------------------------------------------------------------------------------------------------/
| <===========External Functions (used by Action entries)
/------------------------------------------------------------------------------------------------------*/
function mainProcess(){
	var isCandD = false;
	var tToday = new Date(); 
	//if (testDate != "") tToday = testDate; //--- Testing

	logDebug2("<br> <Font Color=GRAY> Today is " + tToday);
	/// Get master list of Faclities
	// Cycle through the Active Facility Records
	logDebug2("<br> <Font Color=GRAY> Begin Batch Job - Create new Facility Reporting Records based on previous month's data");
	var facilityArray = new Array;
	var facilityCurrentArray = new Array;
	var emptyCm1 = aa.cap.getCapModel().getOutput();
	var emptyCt1 = emptyCm1.getCapType();
	emptyCt1.setGroup("Sanitation");
	emptyCt1.setType("Facilities");
	emptyCt1.setSubType("Facility");
	emptyCt1.setCategory("NA");
	emptyCm1.setCapType(emptyCt1);
	emptyCm1.setCapStatus("Active"); // commented out - code now gets all records regarless of status then filters out the inactive ones on line 172
	var getCapResult = aa.cap.getCapIDListByCapModel(emptyCm1);
	if (getCapResult.getSuccess()) {
		facilityArray = getCapResult.getOutput();
	} else {
		facilityArray = [];
	}
	for (x in facilityArray){
		contractCapId = facilityArray[x].getCapID();
		contractCap = aa.cap.getCap(contractCapId).getOutput();
		contractAltId = aa.cap.getCapID(contractCapId.getID1(), contractCapId.getID2(), contractCapId.getID3()).getOutput().getCustomID()
		contractCapId = aa.cap.getCapID(contractAltId).getOutput();
		contractCapStatus = contractCap.getCapStatus();
		//aa.print("contractCapStatus = " + contractCapStatus);
		//aa.print("indexOf(EST) = " + contractAltId.indexOf("EST"));
		//if(!matches(contractCapStatus,"Inactive","Application Under Review","Closed") && contractAltId.indexOf("EST")<0){
		if(contractAltId.indexOf("EST")<0){
			facilityCurrentArray.push(contractCapId);
		}
	}
	logDebug2("<br> <Font Color=GRAY> " + facilityCurrentArray.length + " Facility Records found that are Active");
	
	for(x in facilityCurrentArray)
		{
		if (elapsed() > maxSeconds) // only continue if time hasn't expired
			{
			logDebug2("A script timeout has caused partial completion of this process.  Please re-run.  " + elapsed() + " seconds elapsed, " + maxSeconds + " allowed.") ;
			timeExpired = true ;
			break;
			}
		var thisFacilityCapId = facilityCurrentArray[x];
		var thisFacilityAltId = thisFacilityCapId.getCustomID();
		var thisFacilityCap = aa.cap.getCap(thisFacilityCapId).getOutput();
		var thisFacilityCapModel = thisFacilityCap.getCapModel();
		var thisFacilityAppName = thisFacilityCapModel.getSpecialText();
		var newCapID = null;
		//aa.print("");
		logDebug2("<br> <Font Color=Blue> Processing Facility Record: " + thisFacilityAltId);

		//Debug
		//if (thisFacilityAltId != "FAC-1007") {
		//	continue;
		//}
		

		// 2. Take that list of Facility records and get the children Report records	
		flagCurrentRepExists = false;
		thisPrevReportCapId = null;
		aryChildReps = new Array;
		aryChildRepsInitial = new Array;
		aryChildRepsPrevYear = new Array;
		/// Monthly Report Records
		logDebug2("<br> <Font Color=RED> Processing Reports")
		logDebug2("<Font Color=GRAY>")
		
		// Get List of reports and filter for only this years reports
		aryChildRepsInitial = getChildren("Sanitation/Facilities/Reporting/NA",thisFacilityCapId);
		for(v in aryChildRepsInitial){
			repCapId = aryChildRepsInitial[v]
			repAltId = repCapId.getCustomID();		
			thisReportCap = aa.cap.getCap(repCapId).getOutput();
			var thisFileDate = thisReportCap.getFileDate();
			fileDateYear = thisFileDate.getYear();
			//filter based on current year
			if(fileDateYear == tToday.getFullYear()){
				aryChildReps.push(repCapId)
			}
		}
		// determine if there is already a report for the current month
		for(v in aryChildReps){
			thisReport = aryChildReps[v];
			thisReportAltId = thisReport.getCustomID();
			thisReportCap = aa.cap.getCap(thisReport).getOutput();
			var thisFileDate = thisReportCap.getFileDate();
			fileDateMonth = thisFileDate.getMonth();
			if(fileDateMonth == tToday.getMonth()+1){
				flagCurrentRepExists = true;
				logDebug2("<br><Font Color=GRAY> Current Facility Months Report Record " + thisReportAltId + " already exists for " + getMonthName(tToday.getMonth()+1) + ", skipping Report");
			}
		}
		if (!flagCurrentRepExists) {
			// If not, then get the last months report for duplication	
			// If the current month is January then we must get the records from the previous yaar
			if(getMonthName(tToday.getMonth()+1) == "January"){
				for(v in aryChildRepsInitial){
					repPrevCapId = aryChildRepsInitial[v]
					repPrevAltId = repPrevCapId.getCustomID();
					thisPrevReportCap = aa.cap.getCap(repPrevCapId).getOutput();
					var thisPrevFileDate = thisPrevReportCap.getFileDate();
					filePrevDateYear = thisPrevFileDate.getYear();				
					if(filePrevDateYear == (tToday.getFullYear()-1)){
						aryChildRepsPrevYear.push(repPrevCapId)
					}
					for(v in aryChildRepsPrevYear){
						thisReport = aryChildRepsPrevYear[v];
						thisReportAltId = thisReport.getCustomID();
						thisReportCap = aa.cap.getCap(thisReport).getOutput();
						var thisFileDate = thisReportCap.getFileDate();
						fileDateMonth = thisFileDate.getMonth();
						if(fileDateMonth == 12){
							thisPrevReportCapId = thisReport;
							logDebug2("<br><Font Color=GRAY> DB******** Previous Months Facility Report Record " + thisReportAltId + " found for " + getMonthName(tToday.getMonth()));
						}
					}
				}
			}
			// Otherwise get from current year
			if(getMonthName(tToday.getMonth()+1) != "January"){
				for(v in aryChildReps){
					thisReport = aryChildReps[v];
					thisReportAltId = thisReport.getCustomID();
					thisReportCap = aa.cap.getCap(thisReport).getOutput();
					var thisFileDate = thisReportCap.getFileDate();
					fileDateMonth = thisFileDate.getMonth()
					if(fileDateMonth == tToday.getMonth()){
						thisPrevReportCapId = thisReport;
						logDebug2("<br><Font Color=GRAY> Previous Months Facility Report Record " + thisReportAltId + " found for " + getMonthName(tToday.getMonth()));
					}
				}
			}
			logDebug2("<Font Color=GRAY>")
				
			// Calculate Report Due Date
			vMonthForDueDate = tToday.getMonth()+1;
			var dueDateStr = ("0" + vMonthForDueDate.toString().slice(-2)) + "/20/" + tToday.getFullYear();
			
			// Set the Report Start Date
			//aa.print("tToday.getMonth() = " + tToday.getMonth());
			if (tToday.getMonth() == 0) {
				var startDateStr = "12/01/" + (tToday.getFullYear()-1);
			} else {
				var startDateStr = ("0" + (tToday.getMonth())).slice(-2) + "/01/" + tToday.getFullYear()
			}
			var startDate = new Date(startDateStr);
			//aa.print("Report startDate = " + startDate);

			// Set the Report End Date
			if (tToday.getMonth() == 0) {
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + (tToday.getFullYear()-1);
			} else {
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + tToday.getFullYear();
			}
			var endDate = new Date(endDateStr);
			//aa.print("Report endDate = " + endDate);
			
			// If C&D ONLY, set due date by quarter, otherwise monthly
			if (getAppSpecific("C&D Processing",thisFacilityCapId) == "CHECKED" &&
				getAppSpecific("recycLA Certification",thisFacilityCapId) != "CHECKED" &&
				getAppSpecific("Other",thisFacilityCapId) != "CHECKED") {
				//aa.print("Is C&D Processing!");

				/// Quarter Information
				// Calculate what quarter it is
				var vQuarter = null;
				if(matches(tToday.getMonth()+1,2,3,4)){
					vQuarter = "Q1";
					vMonthForDueDate = 4;
					}
				if(matches(tToday.getMonth()+1,5,6,7)){
					vQuarter = "Q2";
					vMonthForDueDate = 7;
					}
				if(matches(tToday.getMonth()+1,8,9,10)){
					vQuarter = "Q3";
					vMonthForDueDate = 10;
					}
				if(matches(tToday.getMonth()+1,11,12,1)){
					vQuarter = "Q4";
					vMonthForDueDate = 1;
					}
				dueDateStr = ("0" + vMonthForDueDate.toString().slice(-2)) + "/20/" + (tToday.getFullYear());

				// If its Q4 then the due date is on the following year
				if(matches(tToday.getMonth()+1,11,12)){
					dueDateStr = ("0" + vMonthForDueDate.toString().slice(-2)) + "/20/" + (tToday.getFullYear()+1);
				}
			} 
			//aa.print("dueDateStr = " + dueDateStr);

			// Set Report Due Date
			var dueDate = new Date(dueDateStr);
			//aa.print("Report dueDate = " + dueDate);


			// If it DOES exist use it as a base for the current months New report
			if(thisPrevReportCapId != null){
				var newCapID = createTempRecordLocal("Sanitation/Facilities/Reporting/NA","Reporting Contact",thisPrevReportCapId);
				aa.cap.createAppHierarchy(thisFacilityCapId, newCapID);
				prevCap = aa.cap.getCap(thisPrevReportCapId).getOutput();
				// Copy the ASI/ASIT data from the previous record to the new record
				copyASITablesIgnore(thisPrevReportCapId, newCapID,"SPECIAL OCCURRENCES,FACILITY COMMUNICATION LOG","Re-allocated Tons to MSW*,Number of Truckloads,Tons,Comments,Adjustment 1 Date,Tons Adjustment 1,Adjustment 2 Date,Tons Adjustment 2,Adjustment 3 Date,Tons Adjustment 3,Description of Adjustment,Notes (Internal),Destination Type")

				// Other Transactional Data from Parent
				editAppSpecific("C&D Processing",getAppSpecific("C&D Processing",thisFacilityCapId),newCapID);
				editAppSpecific("recycLA Certification",getAppSpecific("recycLA Certification",thisFacilityCapId),newCapID);
				editAppSpecific("Other",getAppSpecific("Other",thisFacilityCapId),newCapID);

				// Set Dates
				editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				editAppSpecific("Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID);

				//aa.print("Reporting Period Start = " + aa.util.formatDate(startDate, "MM/dd/YYYY"));
				//aa.print("Reporting Period End = " + aa.util.formatDate(endDate, "MM/dd/YYYY"));
				//aa.print("Report Due Date = " + aa.util.formatDate(dueDate, "MM/dd/YYYY"));
				
				// Set Parent ID
				editAppSpecific("Parent Id",thisFacilityAltId,newCapID)

				// Set The record status to Incomplete
				//updateAppStatus("Incomplete","",newCapID)

				// Set App Name from the facility
				if(thisFacilityAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisFacilityAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Facility Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
			}
			// If no report exists create one?
			else {
				logDebug2("No Previous Facility Monthly Report found so the copy from the previous report to the current report cannot proceed. Creating blank Report Record")
				var newCapID = createTempRecordLocal("Sanitation/Facilities/Reporting/NA","Reporting Contact",thisFacilityCapId);
				aa.cap.createAppHierarchy(thisFacilityCapId, newCapID);
				//updateAppStatus("Incomplete","",newCapID)

				// Transactional Data from Parent
				editAppSpecific("C&D Processing",getAppSpecific("C&D Processing",thisFacilityCapId),newCapID);
				editAppSpecific("recycLA Certification",getAppSpecific("recycLA Certification",thisFacilityCapId),newCapID);
				editAppSpecific("Other",getAppSpecific("Other",thisFacilityCapId),newCapID);

				// Set Dates
				editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				editAppSpecific("Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID)

				//aa.print("Reporting Period Start = " + aa.util.formatDate(startDate, "MM/dd/YYYY"));
				//aa.print("Reporting Period End = " + aa.util.formatDate(endDate, "MM/dd/YYYY"));
				//aa.print("Report Due Date = " + aa.util.formatDate(dueDate, "MM/dd/YYYY"));
				
				// Set Parent ID
				editAppSpecific("Parent Id",thisFacilityAltId,newCapID)

				// Set App Name from the facility
				if(thisFacilityAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisFacilityAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Facility Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
			}
			if(newCapID != null){
				// send email
				var allEmails = "";
				var contacts = getPeople(thisFacilityCapId);
				for (i in contacts) {
					var contact = contacts[i];
					var email = contact.getEmail();
					var conType = contact.getCapContactModel().getPeople().getContactType();
					if (email != null && email != "") {
						allEmails += email + ";";
						var params = aa.util.newHashtable();
						addParameter(params, "$$altID$$", thisFacilityAltId);					
						sendNotification(null, email, "", "LASAN_FACILITY_NEW_REPORT_RECORDS", params, null, thisFacilityCapId);
					}
				}
			}
		}
	}
 }

function getMonthName(monthNumber){
	var month = new Array();
	month[1] = "January";
	month[2] = "February";
	month[3] = "March";
	month[4] = "April";
	month[5] = "May";
	month[6] = "June";
	month[7] = "July";
	month[8] = "August";
	month[9] = "September";
	month[10] = "October";
	month[11] = "November";
	month[12] = "December";
	return month[monthNumber]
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
		ignoreArr = arguments[2];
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
				if (!tsmcoli.hasNext()) // cycle through columns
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
		logDebug2("ASI Table Array : " + tn + " (" + numrows + " Rows)");
	}
}
function elapsed() {
	var thisDate = new Date();
	var thisTime = thisDate.getTime();
	return ((thisTime - startTime) / 1000)
}
function copyAllASIFields(sourceCapId,targetCapId)  // optional groups to include
	{
	var targetCap = aa.cap.getCap(targetCapId).getOutput();
	var targetCapType = targetCap.getCapType();
	var targetCapTypeString = targetCapType.toString();
	var targetCapTypeArray = targetCapTypeString.split("/");

	var sourceASIResult = aa.appSpecificInfo.getByCapID(sourceCapId)

	if (sourceASIResult.getSuccess())
		{ var sourceASI = sourceASIResult.getOutput(); }
	else
		{ aa.print( "**ERROR: getting source ASI: " + sourceASIResult.getErrorMessage()); return false }

	for (ASICount in sourceASI)
		{
		thisASI = sourceASI[ASICount];
		thisASI.setPermitID1(targetCapId.getID1())
		thisASI.setPermitID2(targetCapId.getID2())
		thisASI.setPermitID3(targetCapId.getID3())
		thisASI.setPerType(targetCapTypeArray[1])
		thisASI.setPerSubType(targetCapTypeArray[2])
		aa.cap.createCheckbox(thisASI)
		}
	}
	
function createTempRecordLocal(cType, vContactType, sourceCapId) // optional ASI groups to ignore
{
	var childId = null
	var cTypeArray = cType.split("/");
	try {
		ctm = aa.proxyInvoker.newInstance("com.accela.aa.aamain.cap.CapTypeModel").getOutput();
		ctm.setGroup(cTypeArray[0]);
		ctm.setType(cTypeArray[1]);
		ctm.setSubType(cTypeArray[2]);
		ctm.setCategory(cTypeArray[3]);
		childId = aa.cap.createSimplePartialRecord(ctm, "", "INCOMPLETE EST").getOutput();
		if(sourceCapId != null){
			//aa.cap.createAppHierarchy(sourceCapId, childId);
			copyAddresses(sourceCapId, childId);
			copyParcels(sourceCapId, childId);
			copyOwner(sourceCapId, childId);
			if (String(vContactType).toUpperCase() == "ALL" || String(vContactType).toUpperCase() == "" || String(vContactType).toUpperCase() == "UNDEFINED"){
				copyContacts(sourceCapId, childId)
			}
			else{
				//aa.print("Copying contacts: " + vContactType);
				copyContactsByType(sourceCapId, childId, vContactType);
				}
			copyLicensedProf(sourceCapId, childId);		
		}
	} catch (err) {
		aa.print("createChildTempRecord Error occured: " + err.message);
	}
	return childId;
}

function logDebug2(dstr)
	{
	// function of the same name in ACVCELA_FUNCTIONS creates multi lines in the Batch debug log. Use this one instead
	if(showDebug)
		{
		aa.print(dstr)
		emailText+= dstr + "<br>";
		aa.debug(aa.getServiceProviderCode() + " : " + aa.env.getValue("CurrentUserID"),dstr)
		}
	}