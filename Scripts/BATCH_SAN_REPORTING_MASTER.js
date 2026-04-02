/*------------------------------------------------------------------------------------------------------/
| Program: 
| Client: LA Sanitation
| Batch Job: BATCH_SAN_REPORTING_MASTER_FRA
| Update: 10/24/2019: fixes and commented out updateAppStatus("Incomplete")
|         10/25/2019: added RSP Communication Log table to ignore when copying, also fixed copyASITablesIgnoreLocal()
|         10/31/2019: replacing copyASITablesIgnoreLocal() with new custom function copyASITableIgnoreCols()
|         11/01/2019: added "Base Fee Gross Receipts" to ASIT ignore list
|         12/05/2019: added check for null arrays of child report records
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
|
| START: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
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
function mainProcess()
	{
	var tToday = new Date();
	// For testing January Scenario var tToday = new Date(2019,0,1);
	logDebug2("<br> <Font Color=GRAY> Today is " + tToday);
	// Cycle through the Active Franchise Records and get the managemernt records for the current year
	logDebug2("<br> <Font Color=GRAY> Begin Batch Job - Create new Franchise Reporting Records based on previous month's data");
	var contractArray = new Array;
	var contractCurrentArray = new Array;
	var emptyCm1 = aa.cap.getCapModel().getOutput();
	var emptyCt1 = emptyCm1.getCapType();
	emptyCt1.setGroup("Sanitation");
	emptyCt1.setType("Franchise");
	emptyCt1.setSubType("Contract");
	emptyCt1.setCategory("NA");
	emptyCm1.setCapType(emptyCt1);
	//emptyCm1.setCapStatus("Active"); // commented out - code now gets all records regarless of status then filters out the inactive ones on line 172
	var getCapResult = aa.cap.getCapIDListByCapModel(emptyCm1);
	if (getCapResult.getSuccess()) {
		contractArray = getCapResult.getOutput();
	} else {
		contractArray = [];
	}
	for (x in contractArray){
		contractCapId = contractArray[x].getCapID();
		contractCap = aa.cap.getCap(contractCapId).getOutput();
		contractAltId = aa.cap.getCapID(contractCapId.getID1(), contractCapId.getID2(), contractCapId.getID3()).getOutput().getCustomID()
		contractCapId = aa.cap.getCapID(contractAltId).getOutput();
		contractCapStatus = contractCap.getCapStatus();
		if(!matches(contractCapStatus,"Inactive")){
			contractCurrentArray.push(contractCapId);
		}
	}
	logDebug2("<br> <Font Color=GRAY> " + contractCurrentArray.length + " Contract Records found that are Active");
	for(x in contractCurrentArray)
		{
		if (elapsed() > maxSeconds) // only continue if time hasn't expired
			{
			logDebug2("A script timeout has caused partial completion of this process.  Please re-run.  " + elapsed() + " seconds elapsed, " + maxSeconds + " allowed.") ;
			timeExpired = true ;
			break;
			}
		var manArray = new Array;
		var manCurrentArray = new Array;
		var newCapID = null;
		thisContractCapId = contractCurrentArray[x];
		thisContractAltId = thisContractCapId.getCustomID()
		var thisContractCap = aa.cap.getCap(thisContractCapId).getOutput();
		var thisContractCapModel = thisContractCap.getCapModel();
		var thisContractAppName = thisContractCapModel.getSpecialText();
		logDebug2("<br> <Font Color=Blue> Processing Contract Record: " + thisContractAltId);
		manArray = getChildren("Sanitation/Franchise/Management/NA",thisContractCapId);
		for (x in manArray)
			{
			manCapId = manArray[x]
			manAltId = manCapId.getCustomID();
			manAltIdYear = manAltId.slice(-4)
			//filter based on current year
			if(manAltIdYear == tToday.getFullYear()){
				manCurrentArray.push(manCapId)
				}
			}
		logDebug2("<br> <Font Color=GRAY> " + manCurrentArray.length + " Management Records found for the current year.");
		// If no Managament records found for the current year try the previous year
		var flagUsePreviousYearManRec = false;
		if(manCurrentArray.length == 0)
			{
			logDebug2("<br> <Font Color=GRAY> Checking for Previous Year Management Records ");
			for (x in manArray)
				{
				manCapId = manArray[x]
				manAltId = manCapId.getCustomID();
				manAltIdYear = manAltId.slice(-4)
				//filter based on previous year
				if(manAltIdYear == tToday.getFullYear()-1){
					manCurrentArray.push(manCapId)
					}
				}
			if(manCurrentArray.length > 0)
				{
				flagUsePreviousYearManRec = true;
				}
			else
				{
				logDebug2("<br> <Font Color=GRAY> No Previous Year Management Records found - skipping this Contract ");
				}
			}
		// 2. Take that list of Management records and get the children	Report records	
		flagCurrentDivRepExists = false;
		for (w in manCurrentArray){
			thisPrevDivReport = null;
			thisPrevContReport = null;
			thisPrevFeeReport = null
			aryChildDivReps = new Array;
			thisManCapId = manCurrentArray[w]
			logDebug2("<br> <Font Color=RED> Processing Management Record  " + thisManCapId.getCustomID());

			/// Monthly Diversion Report Records
			logDebug2("<br> <Font Color=RED> Processing Diversion Reports")
			logDebug2("<Font Color=GRAY>")
			aryChildDivReps = getChildren("Sanitation/Franchise/Reporting/Diversion",thisManCapId);
			
			// determine if there is already a report for the current month
			for(v in aryChildDivReps){
				thisDivReport = aryChildDivReps[v];
				thisDivReportAltId = thisDivReport.getCustomID();
				thisDivReportCap = aa.cap.getCap(thisDivReport).getOutput();
				var thisDivFileDate = thisDivReportCap.getFileDate();
				divFileDateMonth = thisDivFileDate.getMonth()
				if(divFileDateMonth == tToday.getMonth()+1){
					flagCurrentDivRepExists = true;
					logDebug2("<br><Font Color=GRAY> Current Diversion Months Report Record " + thisDivReportAltId + " already exists for " + getMonthName(tToday.getMonth()+1) + ", skipping Report");
				}
			}
			// If not, then get the last months report for duplication
			// If the current month is January then we must get the management records from the previous year
			if(!flagCurrentDivRepExists && !flagUsePreviousYearManRec && getMonthName(tToday.getMonth()+1) == "January"){
				var manPrevforJanArray = new Array;
				var aryChildDivRepsPrevYear = new Array;
				for (x in manArray){
					manCapId2 = manArray[x]
					manAltId2 = manCapId2.getCustomID();
					manAltIdYear2 = manAltId2.slice(-4)
					//filter based on previous year
					if(manAltIdYear2 == tToday.getFullYear()-1){
						manPrevforJanArray.push(manCapId2)
					}
				}
				for(x in manPrevforJanArray){
					thisManCapId2 = manPrevforJanArray[w]
					aryChildDivReps2 = getChildren("Sanitation/Franchise/Reporting/Diversion",thisManCapId2);
					for(v in aryChildDivReps2){
						thisDivReport2 = aryChildDivReps2[v]
						thisDivReportAltId2 = thisDivReport2.getCustomID();
						thisDivReportCap2 = aa.cap.getCap(thisDivReport2).getOutput();
						var thisDivFileDate2 = thisDivReportCap2.getFileDate();
						divFileDateYear2 = thisDivFileDate2.getYear();				
						if(divFileDateYear2 == (tToday.getFullYear()-1)){
							aryChildDivRepsPrevYear.push(thisDivReport2)
						}
						for(v in aryChildDivRepsPrevYear){
							thisDivReport3 = aryChildDivRepsPrevYear[v];
							thisDivReportAltId3 = thisDivReport3.getCustomID();
							thisDivReportCap3 = aa.cap.getCap(thisDivReport3).getOutput();
							var thisDivFileDate3 = thisDivReportCap3.getFileDate();
							divFileDateMonth3 = thisDivFileDate3.getMonth();
							if(divFileDateMonth3 == 12){
								thisPrevDivReport = thisDivReport3;
								logDebug2("<br><Font Color=GRAY> ******** Previous Months Facility Report Record " + thisDivReportAltId3 + " found for " + getMonthName(12));
							}
						}
					}
				}
			}
			if(!flagCurrentDivRepExists && !flagUsePreviousYearManRec && getMonthName(tToday.getMonth()+1) != "January"){
				for(v in aryChildDivReps){
					thisDivReport = aryChildDivReps[v];
					thisDivReportAltId = thisDivReport.getCustomID();
					thisDivReportCap = aa.cap.getCap(thisDivReport).getOutput();
					var thisDivFileDate = thisDivReportCap.getFileDate();
					divFileDateMonth = thisDivFileDate.getMonth()
					if(divFileDateMonth == tToday.getMonth()){
						thisPrevDivReport = thisDivReport;
						logDebug2("<br><Font Color=GRAY> Previous Months Diversion Report Record " + thisDivReportAltId + " found for " + getMonthName(tToday.getMonth()));
						}
					}
			}	
			else if (!flagCurrentDivRepExists && flagUsePreviousYearManRec == true)
				{
				// if we are using the previous year Management record then use the last Div report as the template for the new one
				if (aryChildDivReps != null) {    //added 12/5/2019
					thisPrevDivReport = aryChildDivReps[aryChildDivReps.length-1];
					if(thisPrevDivReport != null)
						{logDebug2("Previous Year's Diversion Report Found " + thisPrevDivReport.getCustomID())}
					}
				}

			// If it DOES exist use it as a base for the current months New report
			if(thisPrevDivReport != null && !flagCurrentDivRepExists){
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Diversion","",thisPrevDivReport);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				prevCap = aa.cap.getCap(thisPrevDivReport).getOutput();
				// Copy the ASI/ASIT data from the previous record to the new record
				//copyASITablesIgnoreLocal(thisPrevDivReport, newCapID,"RSP COMMUNICATION LOG","Human Consumption Diverted Tonnage Est.,Animal Consumption Diverted Tonnage Est.,Subcontract Expenditures,Other Cash Payments,In-Kind Services,Comments,Notes (Internal));,Diverted Tonnage Est.,Other Facility,Number of Truckloads,Tons,Next Destination Facility,Adjustment 1 Date,Tons Adjustment 1,Adjustment 2 Date,Tons Adjustment 2,Adjustment 3 Date,Tons Adjustment 3,Description of Adjustments")
				copyASITableIgnoreCols(thisPrevDivReport, newCapID,"FOOD RESCUE","Human Consumption Diverted Tonnage Est.,Animal Consumption Diverted Tonnage Est.,Subcontract Expenditures,Other Cash Payments,In-Kind Services,Facility,Comments,Notes (Internal)");
				copyASITableIgnoreCols(thisPrevDivReport, newCapID,"MATERIAL REUSE","Diverted Tonnage Est.,Subcontract Expenditures,Other Cash Payments,In-Kind Services,Facility,Comments,Notes (Internal)")
				copyASITableIgnoreCols(thisPrevDivReport, newCapID,"TONNAGE REPORT","Other Facility,Number of Truckloads,Tons,Next Destination Facility,Comments,Adjustment 1 Date,Tons Adjustment 1,Adjustment 2 Date,Tons Adjustment 2,Adjustment 3 Date,Tons Adjustment 3,Description of Adjustments,Notes (Internal)")
				
				// Set the Report Start Date
				useAppSpecificGroupName = true;
				var startDateStr = ("0" + (tToday.getMonth())).slice(-2) + "/01/" + tToday.getFullYear()
				var startDate = new Date(startDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				// Set the Report End Date
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + tToday.getFullYear()
				var endDate = new Date(endDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				useAppSpecificGroupName = false;
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set Report Due Date
				var dueDateStr = ("0" + (tToday.getMonth() + 1)).slice(-2) + "/20/" + tToday.getFullYear()
				var dueDate = new Date(dueDateStr);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID)
				// Set The record status to Incomplete
				//updateAppStatus("Incomplete","",newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Franchise Diversion Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
				}
			// If no report exists create one?
			else if(!flagCurrentDivRepExists){
				logDebug2("No Previous Franchise Diversion Report found so the copy from the previous report to the current report cannot proceed. Creating blank Report Record")
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Diversion","",thisManCapId);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				//updateAppStatus("Incomplete","",newCapID)
				// Set the Report Start Date
				useAppSpecificGroupName = true;
				var startDateStr = ("0" + (tToday.getMonth())).slice(-2) + "/01/" + tToday.getFullYear()
				var startDate = new Date(startDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				// Set the Report End Date
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + tToday.getFullYear()
				var endDate = new Date(endDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				useAppSpecificGroupName = false;
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set Report Due Date
				var dueDateStr = ("0" + (tToday.getMonth() + 1)).slice(-2) + "/20/" + tToday.getFullYear()
				var dueDate = new Date(dueDateStr);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Franchise Diversion Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
			}

			/// Monthly Contract Reporting Report Records
			logDebug2("<br> <Font Color=RED> Processing Contract Reporting  Reports")
			logDebug2("<Font Color=GRAY>")
			flagCurrentContRepExists = false;
			aryChildContReps = new Array;
			aryChildContReps = getChildren("Sanitation/Franchise/Reporting/Contract Reporting",thisManCapId);
			// determine if there is already a report for the current month
			for(v in aryChildContReps){
				thisContReport = aryChildContReps[v];
				thisContReportAltId = thisContReport.getCustomID();
				thisConReportCap = aa.cap.getCap(thisContReport).getOutput();
				var thisConFileDate = thisConReportCap.getFileDate();
				conFileDateMonth = thisConFileDate.getMonth()
				if(conFileDateMonth == tToday.getMonth()+1){
					flagCurrentContRepExists = true;
					logDebug2("<br><Font Color=GRAY> Current Contract Months Report Record " + thisContReportAltId + " already exists for " + getMonthName(tToday.getMonth()+1) + ", skipping Report");
				}
			}
			// If not, then get the last months report for duplication
			// If the current month is January then we must get the management records from the previous year
			if(!flagCurrentContRepExists && !flagUsePreviousYearManRec && getMonthName(tToday.getMonth()+1) == "January"){
				var manPrevforJanArray = new Array;
				var aryChildDivRepsPrevYear = new Array;
				for (x in manArray){
					manCapId2 = manArray[x]
					manAltId2 = manCapId2.getCustomID();
					manAltIdYear2 = manAltId2.slice(-4)
					//filter based on previous year
					if(manAltIdYear2 == tToday.getFullYear()-1){
						manPrevforJanArray.push(manCapId2)
					}
				}
				for(x in manPrevforJanArray){
					thisManCapId2 = manPrevforJanArray[w]
					aryChildContReps2 = getChildren("Sanitation/Franchise/Reporting/Contract Reporting",thisManCapId2);
					for(v in aryChildContReps2){
						thisContReport2 = aryChildContReps2[v]
						thisContReportAltId2 = thisContReport2.getCustomID();
						thisContReportCap2 = aa.cap.getCap(thisContReport2).getOutput();
						var thisContFileDate2 = thisContReportCap2.getFileDate();
						contFileDateYear2 = thisContFileDate2.getYear();				
						if(contFileDateYear2 == (tToday.getFullYear()-1)){
							aryChildDivRepsPrevYear.push(thisContReport2)
						}
						for(v in aryChildDivRepsPrevYear){
							thisContReport3 = aryChildDivRepsPrevYear[v];
							thisContReportAltId3 = thisContReport3.getCustomID();
							thisContReportCap3 = aa.cap.getCap(thisContReport3).getOutput();
							var thisContFileDate3 = thisContReportCap3.getFileDate();
							contFileDateMonth3 = thisContFileDate3.getMonth();
							if(contFileDateMonth3 == 12){
								thisPrevContReport = thisContReport3;
								logDebug2("<br><Font Color=GRAY> ******** Previous Months Facility Report Record " + thisDivReportAltId3 + " found for " + getMonthName(12));
							}
						}
					}
				}
			}
			if(!flagCurrentContRepExists && !flagUsePreviousYearManRec && getMonthName(tToday.getMonth()+1) != "January"){
				for(v in aryChildContReps){
					thisContReport = aryChildContReps[v];
					thisContReportAltId = thisContReport.getCustomID();
					thisConReportCap = aa.cap.getCap(thisContReport).getOutput();
					var thisConFileDate = thisConReportCap.getFileDate();
					conFileDateMonth = thisConFileDate.getMonth()
					if(conFileDateMonth == tToday.getMonth()){
						thisPrevContReport = thisContReport;
						logDebug2("<br><Font Color=GRAY> Previous Months Contract Report Record " + thisContReportAltId + " found for " + getMonthName(tToday.getMonth()));
						}
					}
				}
			else if (!flagCurrentContRepExists && flagUsePreviousYearManRec == true)
				{
				// if we are using the previous year Management record then use the last Div report as the template for the new one
				if (aryChildContReps != null) {    //added 12/5/2019
					thisPrevContReport = aryChildContReps[aryChildContReps.length-1];
					if(thisPrevContReport!= null)
						{logDebug2("Previous Year's Contract Reporting Report Found " + thisPrevContReport.getCustomID())}
					}
				}
				
			// If it does exist use it as a base for the current months New report
			if(thisPrevContReport != null && !flagCurrentContRepExists){
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Contract Reporting","",thisPrevContReport);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				prevCap = aa.cap.getCap(thisPrevContReport).getOutput();
				// Copy the ASI/ASIT data from the previous record to the new record
				//copyASITablesIgnoreLocal(thisPrevContReport, newCapID,"RSP COMMUNICATION LOG","Number of Customers Contacted for Waste Assessments,Customer Contacts and Training Contacted,Customer Site Visits To Provide Education Material Contacted,Presentations (General Training) Contacted,Presentations (Focused Training) Contacted,Public Events/Tabling Contacted,Quarterly Webinars Contacted,Number of Customer Waste Assessments Conducted,Customer Contacts and Training Conducted,Customer Site Visits Conducted To Provide Education Material,Number of Presentations (General Training) Conducted,Number of Presentations (Focused Training) Conducted,Number of Public Events/Tabling Conducted,Quarterly Webinars Conducted,Notes (Internal),Customer Name,Address/Location,Date,Contact Type,Offered/Received,Outreach Reason,Contamination Visit,Refusal Type,Outreach Type,Materials Distributed,Number of Materials Distributed,Description,Yes/No,Quantity,Fleet Status,Comments")
				copyASITableIgnoreCols(thisPrevContReport, newCapID,"CUSTOMER SITE VISITS","Number of Customers Contacted for Waste Assessments,Customer Contacts and Training Contacted,Customer Site Visits To Provide Education Material Contacted,Presentations (General Training) Contacted,Presentations (Focused Training) Contacted,Public Events/Tabling Contacted,Quarterly Webinars Contacted,Number of Customer Waste Assessments Conducted,Customer Contacts and Training Conducted,Customer Site Visits Conducted To Provide Education Material,Number of Presentations (General Training) Conducted,Number of Presentations (Focused Training) Conducted,Number of Public Events/Tabling Conducted,Quarterly Webinars Conducted,Notes (Internal)");
				copyASITableIgnoreCols(thisPrevContReport, newCapID,"RECYCLING OUTREACH & EDUCATION","Customer Name,Address/Location,Date,Contact Type,Offered/Received,Outreach Reason,Contamination Visit,Refusal Type,Outreach Type,Number of Attendees,Materials Distributed - Poster,Materials Distributed - Door hangers,Materials Distributed - Magnet,Materials Distributed - Welcome Packets,Materials Distributed - Letters,Materials Distributed - Flyers,Materials Distributed - Reusable Bags,Materials Distributed - Industry Specific PPT,Materials Distributed - Videos,Materials Distributed - Social Media Spots,Materials Distributed - Social Media Updates,Materials Distributed - Stickers,Materials Distributed - Newsletter FAQs,Materials Distributed - FAQs,Materials Distributed - Unresponsive Customer Packets,Materials Distributed - Invoice Inserts/Buck Slips Digital Outreach,Materials Distributed - Digital Outreach,Number of Materials Distributed,Description,Notes (Internal)");
				copyASITableIgnoreCols(thisPrevContReport, newCapID,"METHOD OF OUTREACH BY CATEGORY","Yes/No,Quantity,Description,Quantity,Notes (Internal)");
				copyASITableIgnoreCols(thisPrevContReport, newCapID,"FLEET REPORT","Fleet Status,Comments,Notes (Internal)");
				
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set the Report Start Date
				useAppSpecificGroupName = true;
				var startDateStr = ("0" + (tToday.getMonth())).slice(-2) + "/01/" + tToday.getFullYear()
				var startDate = new Date(startDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				// Set the Report End Date
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + tToday.getFullYear()
				var endDate = new Date(endDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				useAppSpecificGroupName = false;
				// Set Report Due Date
				var dueDateStr = ("0" + (tToday.getMonth() + 1)).slice(-2) + "/20/" + tToday.getFullYear()
				var dueDate = new Date(dueDateStr);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID)
				// Set The record status to Incomplete
				//updateAppStatus("Incomplete","",newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Franchise Contract Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
				}
			// If no report exists create one?
			else if (!flagCurrentContRepExists){
				logDebug2("<br><Font Color=GRAY>No Previous Report found so the copy from the previous report to the current report cannot proceed. Creating blank Report Record")
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Contract Reporting","",thisManCapId);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				//updateAppStatus("Incomplete","",newCapID)
				// Set the Report Start Date
				useAppSpecificGroupName = true;
				var startDateStr = ("0" + (tToday.getMonth())).slice(-2) + "/01/" + tToday.getFullYear()
				var startDate = new Date(startDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
				// Set the Report End Date
				var endDateStr = ("0" + (tToday.getMonth()+1)).slice(-2) + "/0/" + tToday.getFullYear()
				var endDate = new Date(endDateStr);
				editAppSpecific("MONTHLY REPORT INFORMATION.Reporting Period End",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
				useAppSpecificGroupName = false;
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set Report Due Date
				var dueDateStr = ("0" + (tToday.getMonth() + 1)).slice(-2) + "/20/" + tToday.getFullYear()
				var dueDate = new Date(dueDateStr);
				editAppSpecific("Report Due Date",aa.util.formatDate(dueDate, "MM/dd/YYYY"),newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Franchise Contract Monthly Report " + newCapID.getCustomID() + " created for  " + getMonthName(tToday.getMonth()+1));
				}	

			/// Quarterly Fees Reporting Report Records
			logDebug2("<br> <Font Color=RED> Processing Fees Reporting Reports")
			logDebug2("<Font Color=GRAY>")
			// Calculate what quarter it is
			var vQuarter = null
			if(matches(tToday.getMonth()+1,1,2,3)){
				vQuarter = "Q1"
				}
			if(matches(tToday.getMonth()+1,4,5,6)){
				vQuarter = "Q2"
				}
			if(matches(tToday.getMonth()+1,7,8,9)){
				vQuarter = "Q3"
				}
			if(matches(tToday.getMonth()+1,10,11,12)){
				vQuarter = "Q4"
				}
			flagCurrentFeeRepExists = false;
			aryChildFeeReps = new Array;
			aryChildFeeReps = getChildren("Sanitation/Franchise/Reporting/Fees",thisManCapId);
			// determine if there is already a report for the current month
			for(v in aryChildFeeReps){
				thisFeeReport = aryChildFeeReps[v];
				thisFeeReportAltId = thisFeeReport.getCustomID();
				thisFeeReportCap = aa.cap.getCap(thisFeeReport).getOutput();
				var thisFeeFileDate = thisFeeReportCap.getFileDate();
				feeFileDateMonth = thisFeeFileDate.getMonth();
				var vFileQuarter = null
				if(matches(feeFileDateMonth,1,2,3)){
					vFileQuarter = "Q1"
					}
				if(matches(feeFileDateMonth,4,5,6)){
					vFileQuarter = "Q2"
					}
				if(matches(feeFileDateMonth,7,8,9)){
					vFileQuarter = "Q3"
					}
				if(matches(feeFileDateMonth,10,11,12)){
					vFileQuarter = "Q4"
					}
				if(vFileQuarter == vQuarter){
					flagCurrentFeeRepExists = true;
					logDebug2("<br><Font Color=GRAY> Current Quarter Fees Reporting Report Record for " + vFileQuarter + " Already Exists " + thisFeeReportAltId + ", skipping Report for " + vFileQuarter);
				}
			}
			// If not, then get the last months report for duplication
			if(!flagCurrentFeeRepExists && !flagUsePreviousYearManRec){
				for(v in aryChildFeeReps){
					thisFeeReport = aryChildFeeReps[v];
					thisFeeReportAltId = thisFeeReport.getCustomID();
					thisFeeReportCap = aa.cap.getCap(thisFeeReport).getOutput();
					var thisFeeFileDate = thisFeeReportCap.getFileDate();
					feeFileDateMonth = thisFeeFileDate.getMonth();
					if(vQuarter == "Q1")
					// may have to go back to the previous year
						{
						manArrayForQ4 = new Array;
						manQArray = new Array;
						manQArray = getChildren("Sanitation/Franchise/Management/NA",thisContractCapId);
						for (x in manQArray)
							{
							manQCapId = manQArray[x]
							manQAltId = manQCapId.getCustomID();
							manQAltIdYear = manQAltId.slice(-4)
							//filter based on previous year
							if(manQAltIdYear == tToday.getFullYear()-1){
								manArrayForQ4.push(manQCapId)
								}
							}
						if(manArrayForQ4.length >0){
							// get the Q4 fee record
							aryChildQFeeReps = getChildren("Sanitation/Franchise/Reporting/Fees",manArrayForQ4[0]);
							if (aryChildQFeeReps != null) {    //added 12/5/2019
								thisPrevFeeReport = aryChildQFeeReps[aryChildQFeeReps.length-1];
								logDebug2("<br><Font Color=GRAY> Previous Quarter Fee Reporting Report Record " + thisFeeReportAltId + " found for Q4" );
								}
							}
						}
					if(vQuarter == "Q2" && matches(feeFileDateMonth,1,2,3))			
						{
						thisPrevFeeReport = thisFeeReport;
						logDebug2("<br><Font Color=GRAY> Previous Quarter Fee Reporting Report Record " + thisFeeReportAltId + " found for Q1" );
						}
					if(vQuarter == "Q3" && matches(feeFileDateMonth,4,5,6))				
						{
						thisPrevFeeReport = thisFeeReport;
						logDebug2("<br><Font Color=GRAY> Previous Quarter Fee Reporting Report Record " + thisFeeReportAltId + " found for Q2" );						
						}
					if(vQuarter == "Q4" && matches(feeFileDateMonth,7,8,9))
						{
						thisPrevFeeReport = thisFeeReport;
						logDebug2("<br><Font Color=GRAY> Previous Quarter Fee Reporting Report Record " + thisFeeReportAltId + " found for Q3" );						
						}
					}
				}
			else if (!flagCurrentFeeRepExists && flagUsePreviousYearManRec == true)
				{
				// if we are using the previous year Management record then use the last Div report as the template for the new one
				if (aryChildFeeReps != null) {    //added 12/5/2019
					thisPrevFeeReport = aryChildFeeReps[aryChildFeeReps.length-1];
					if(thisPrevFeeReport != null)
						{logDebug2("Previous Year's Contract Reporting Report Found " + thisPrevFeeReport.getCustomID())}
					}
				}
				
			// If it does exist use it as a base for the current months New report
			if(thisPrevFeeReport != null && !flagCurrentFeeRepExists){
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Fees","",thisPrevFeeReport);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				prevCap = aa.cap.getCap(thisPrevFeeReport).getOutput();
				// Copy the ASI/ASIT data from the previous record to the new record
				editAppSpecific("Waste Hauler Permit ID",getAppSpecific("Waste Hauler Permit ID",thisPrevFeeReport),newCapID)
				//copyASITablesIgnoreLocal(thisPrevFeeReport, newCapID,"RSP COMMUNICATION LOG","Base Fee Gross Receipts,Total recycLA Base Fee,Adjustment 1 Date,Adjustment 1 Base Fee Gross Receipts ,Adjustment 1 Total recycLA Base Fee,Adjustment 2 Date,Adjustment 2 Base Fee Gross Receipts ,Adjustment 2 Total recycLA Base Fee,Adjustment 3 Date,Adjustment 3 Base Fee Gross Receipts,Adjustment 3 Total recycLA Base Fee,Extra Services Gross Receipts,Studio Services Gross Receipts,Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Total recycLA Non-Base Fee ,Adjustment 1 Date,Adjustment 1 Extra Services Gross Receipts,Adjustment 1 Studio Services Gross Receipts,Adjustment 1 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 1 Total recycLA Non-Base Fee,Adjustment 2 Date,Adjustment 2 Extra Services Gross Receipts,Adjustment 2 Studio Services Gross Receipts,Adjustment 2 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 2 Total recycLA Non-Base Fee,Adjustment 3 Date,Adjustment 3 Extra Services Gross Receipts,Adjustment 3 Studio Services Gross Receipts,Adjustment 3 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 3 Total recycLA Non-Base Fee,Adjustments,TOTAL recycLA AMOUNT DUE")
				copyASITableIgnoreCols(thisPrevFeeReport, newCapID, "RECYCLA BASE FEE","Base Fee Gross Receipts,Total recycLA Base Fee,Adjustment 1 Date,Adjustment 1 Base Fee Gross Receipts,Adjustment 1 Total recycLA Base Fee,Adjustment 2 Date,Adjustment 2 Base Fee Gross Receipts,Adjustment 2 Total recycLA Base Fee,Adjustment 3 Date,Adjustment 3 Base Fee Gross Receipts,Adjustment 3 Total recycLA Base Fee");
				copyASITableIgnoreCols(thisPrevFeeReport, newCapID, "RECYCLA NON-BASE FEE","Extra Services Gross Receipts,Studio Services Gross Receipts,Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Total recycLA Non-Base Fee,Adjustment 1 Date,Adjustment 1 Extra Services Gross Receipts,Adjustment 1 Studio Services Gross Receipts,Adjustment 1 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 1 Total Non-Base Fee,Adjustment 2 Date,Adjustment 2 Extra Services Gross Receipts,Adjustment 2 Studio Services Gross Receipts,Adjustment 2 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 2 Total recycLA Non-Base Fee,Adjustment 3 Date,Adjustment 3 Extra Services Gross Receipts,Adjustment 3 Studio Services Gross Receipts,Adjustment 3 Total Non-Base Rate Gross Receipts Subject to recycLA Fee,Adjustment 3 Total recycLA Non-Base Fee");
				copyASITableIgnoreCols(thisPrevFeeReport, newCapID, "OTHER RECYCLA FEES","Overdue Unpaid recycLA Fee(s),Adjustments,TOTAL recycLA AMOUNT DUE");
				
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set the Report Start Date
				if(vQuarter == "Q1")
					{
					varTmpYear =  parseInt(tToday.getFullYear())
					varTmpYear = varTmpYear-1
					var startDateStr = "10/01/" + varTmpYear
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}
				if(vQuarter == "Q2")
					{
					var startDateStr = ("0" + (1)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q3")
					{
					var startDateStr = ("0" + (4)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q4")
					{
					var startDateStr = ("0" + (7)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}								
				// Set the Report End Date
				if(vQuarter == "Q1")
					{
					varTmpYear =  parseInt(tToday.getFullYear())
					varTmpYear = varTmpYear-1
					var endDateStr = ("0" + (1)).slice(-2) + "/0/" + varTmpYear
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}
				if(vQuarter == "Q2")
					{
					var endDateStr = ("0" + (4)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q3")
					{
					var endDateStr = ("0" + (7)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q4")
					{
					var endDateStr = ("0" + (10)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}
					
				// Set The record status to Incomplete
				//updateAppStatus("Incomplete","",newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY>  Franchise Contract Reporting QUARTERLY Report " + newCapID.getCustomID() + " created for  " + thisContractAltId);
			}
			// If no report exists create one?
			else if (!flagCurrentFeeRepExists){
				logDebug2("<br><Font Color=GRAY>No Previous Report found so the copy from the previous report to the current report cannot proceed. Creating blank Report Record")
				var newCapID = createTempRecordLocal("Sanitation/Franchise/Reporting/Fees","",thisManCapId);
				aa.cap.createAppHierarchy(thisManCapId, newCapID);
				//updateAppStatus("Incomplete","",newCapID)
				// Set the Report Start Date
				if(vQuarter == "Q1")
					{
					varTmpYear =  parseInt(tToday.getFullYear())
					varTmpYear = varTmpYear-1
					var startDateStr = "10/01/" + varTmpYear
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}
				if(vQuarter == "Q2")
					{
					var startDateStr = ("0" + (1)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q3")
					{
					var startDateStr = ("0" + (4)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					logDebug2("Here " + startDateStr + " " + startDate)
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q4")
					{
					var startDateStr = ("0" + (7)).slice(-2) + "/01/" + tToday.getFullYear()
					var startDate = new Date(startDateStr);
					editAppSpecific("Reporting Period Start",aa.util.formatDate(startDate, "MM/dd/YYYY"),newCapID);
					}								
				// Set the Report End Date
				if(vQuarter == "Q1")
					{
					varTmpYear =  parseInt(tToday.getFullYear())
					varTmpYear = varTmpYear-1
					var endDateStr = ("0" + (1)).slice(-2) + "/0/" + varTmpYear
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}
				if(vQuarter == "Q2")
					{
					var endDateStr = ("0" + (4)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q3")
					{
					var endDateStr = ("0" + (7)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}				
				if(vQuarter == "Q4")
					{
					var endDateStr = ("0" + (10)).slice(-2) + "/0/" + tToday.getFullYear()
					var endDate = new Date(endDateStr);
					editAppSpecific("Report End Date",aa.util.formatDate(endDate, "MM/dd/YYYY"),newCapID);
					}
				// Set Parent ID
				editAppSpecific("Parent Id",manAltId,newCapID)
				// Set App Name from the Contract
				if(thisContractAppName != null){
					var thisNewRepCap = aa.cap.getCap(newCapID).getOutput();
					var thisNewCapModel = thisNewRepCap.getCapModel()
					thisNewCapModel.setSpecialText(thisContractAppName)
					setNameResult = aa.cap.editCapByPK(thisNewCapModel)
				}
				logDebug2("<br><Font Color=GRAY> Franchise Contract Reporting QUARTERLY Report " + newCapID.getCustomID() + " created for  " + vQuarter);
				}
			}
			if(newCapID != null){
				// send email
				var allEmails = "";
				var contacts = getPeople(thisContractCapId);
				for (i in contacts) {
					var contact = contacts[i];
					var email = contact.getEmail();
					var conType = contact.getCapContactModel().getPeople().getContactType();
					if (email != null && email != "") {
						allEmails += email + ";";
						var params = aa.util.newHashtable();
						addParameter(params, "$$altID$$", thisContractAltId);					
						sendNotification(null, email, "", "LASAN_FRANCHISE_NEW_REPORT_RECORDS", params, null, thisContractCapId);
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
				copyContacts(sourceCapId, childId, vContactType);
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