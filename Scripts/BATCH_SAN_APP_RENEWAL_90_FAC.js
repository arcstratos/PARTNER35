/*------------------------------------------------------------------------------------------------------/
| Program: 
| Client: LA Sanitation
| Batch Job: BATCH_SAN_APP_RENEWAL_90_FAC
| Updates:
|   10/09/2019, ghess - added get caps by status so now looks for Active and New statuses. Also commented out SQL.
|   10/24/2019, ghess - added check for parent records id not "EST". Modified to check for due date range.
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
function mainProcess()
	{
	//get facility records and find renewal date
	var tToday = new Date();
	logDebug2("<br> <Font Color=GRAY> Today is " + tToday);
	/// Get master list of Facilities
	// Cycle through the Active Facility Records
	logDebug2("<br> <Font Color=GRAY> Begin Batch Job - Create new Facility Renewal Records");
	var facilityArray = new Array;
	var facilityCurrentArray = new Array;
	var emptyCm1 = aa.cap.getCapModel().getOutput();
	var emptyCt1 = emptyCm1.getCapType();
	emptyCt1.setGroup("Sanitation");
	emptyCt1.setType("Facilities");
	emptyCt1.setSubType("Facility");
	emptyCt1.setCategory("NA");
	emptyCm1.setCapType(emptyCt1);
	emptyCm1.setCapStatus("Active");
	var getCapResult = aa.cap.getCapIDListByCapModel(emptyCm1);
	if (getCapResult.getSuccess()) {
		facilityActiveArray = getCapResult.getOutput();
	} else {
		facilityActiveArray = [];
	}

	emptyCm1.setCapStatus("New");
	var getCapResult = aa.cap.getCapIDListByCapModel(emptyCm1);
	if (getCapResult.getSuccess()) {
		facilityNewArray = getCapResult.getOutput();
	} else {
		facilityNewArray = [];
	}
	facilityArray = facilityNewArray.concat(facilityActiveArray);


	for (x in facilityArray){
		contractCapId = facilityArray[x].getCapID();
		contractCap = aa.cap.getCap(contractCapId).getOutput();
		contractAltId = aa.cap.getCapID(contractCapId.getID1(), contractCapId.getID2(), contractCapId.getID3()).getOutput().getCustomID()
		contractCapId = aa.cap.getCapID(contractAltId).getOutput();
		contractCapStatus = contractCap.getCapStatus();
		//note: the following check will always be true since searching for only New and Active
		if(!matches(contractCapStatus,"Inactive")&& contractAltId.indexOf("EST")<0){
			facilityCurrentArray.push(contractCapId);
		}
	}
	logDebug2("<br> <Font Color=GRAY> " + facilityCurrentArray.length + " Facility Records found");
	//var renewal90DayDate = convertDate(dateAdd(null,90))
	//logDebug2("<br> <Font Color=Gray> Looking for Expirations up to and including " + renewal90DayDate);
	
	for(x in facilityCurrentArray){
		if (elapsed() > maxSeconds) // only continue if time hasn't expired
			{
			logDebug2("A script timeout has caused partial completion of this process.  Please re-run.  " + elapsed() + " seconds elapsed, " + maxSeconds + " allowed.") ;
			timeExpired = true ;
			break;
			}
		var thisFacilityCapId = facilityCurrentArray[x];
		var thisFacilityAltId = thisFacilityCapId.getCustomID();
		logDebug2("<br> <Font Color=Blue> Processing Facility Record: " + thisFacilityAltId);
		
		if(getAppSpecific("Renewal Due Date",thisFacilityCapId) != null){
			var renewalASIDate = convertDate(getAppSpecific("Renewal Due Date",thisFacilityCapId));
			var renewal90DayDate = convertDate(dateAdd(getAppSpecific("Renewal Due Date",thisFacilityCapId),-90));
		}
		else{
			logDebug2("<br> <Font Color=Gray> This Facility Record " + thisFacilityAltId + " has no value for the custom field renewal Due Date so it cannot be processed, skipping record" )
			continue;
		}
		
		//logDebug2("<br> <Font Color=Gray> the facility renewal due date is " + renewalASIDate);
		logDebug2("<br> <Font Color=Gray> the facility renewal due date range is " + renewal90DayDate  + " to " + renewalASIDate);

		//if(renewalASIDate <= renewal90DayDate){
		if(tToday >= renewal90DayDate && tToday <= renewalASIDate){
			logDebug2("<br> <Font Color=Gray> Facility Record: " + thisFacilityAltId + " is ready for Renewal, checking for existing Renewal record");
			// check to see if a renewal record already exists for this time period
			aryChildApps = getChildren("Sanitation/Facilities/Application/NA",thisFacilityCapId);
			var flagAppAlreadyExists = false;
			for(v in aryChildApps){
				thisChildAppCapId= aryChildApps[v];
				thisChildAppAltId = thisChildAppCapId.getCustomID();
				thisChildAppCap = aa.cap.getCap(thisChildAppCapId).getOutput();
				thisChildCapStatus = thisChildAppCap.getCapStatus();
				var thisAppFileDate = convertDate(thisChildAppCap.getFileDate());
				if(!matches(thisChildCapStatus,"Closed","Closed-No Update") && thisChildAppCap.getFileDate().getYear() == tToday.getFullYear()){
					flagAppAlreadyExists = true;
					logDebug2("<br> <Font Color=Gray> Facility Record Renewal record " + thisChildAppAltId + " already exists for the current Renewal period");
				}
			}
			// if no then create new renewal record
			if(!flagAppAlreadyExists){
				var newCapID = createTempRecordLocal("Sanitation/Facilities/Application/NA","",thisFacilityCapId);
				
				/***************************************************************************************************
				// Update for ACA
				var agency = aa.getServiceProviderCode()
				var initialContext = aa.proxyInvoker.newInstance("javax.naming.InitialContext", null).getOutput();
				var ds = initialContext.lookup("java:/AA");
				var conn = ds.getConnection();
				var selectString = "UPDATE B1PERMIT SET B1_CREATED_BY = REC_FUL_NAM WHERE SERV_PROV_CODE = ? AND B1_PER_ID1 = ? AND B1_PER_ID2 = ? AND B1_PER_ID3 = ?";
				logDebug2("DB " + selectString)
				
				var sStmt = conn.prepareStatement(selectString);
				sStmt.setString(1, agency);
				sStmt.setString(2, newCapID.getID1());
				sStmt.setString(3, newCapID.getID2());
				sStmt.setString(4, newCapID.getID3());
				var rSet = sStmt.executeQuery();		
				sStmt.close();
				***************************************************************************************************/
				
				logDebug2("<br> <Font Color=Gray> No current Renewal records exist, creating Renewal Record " + newCapID.getCustomID());
				aa.cap.createAppHierarchy(thisFacilityCapId, newCapID);
				// call shared script to update the record from the facility
				sanFacilityAppRenewCopyFromParent(thisFacilityCapId, newCapID);
				}
			}
		}
 	}

function addParameter(pamaremeters, key, value)
{
	if(key != null)
	{
		if(value == null)
		{
			value = "";
		}
		pamaremeters.put(key, value);
	}
}
function sendNotification(emailFrom,emailTo,emailCC,templateName,params,reportFile)
{
	var itemCap = capId;
	if (arguments.length == 7) itemCap = arguments[6]; // use cap ID specified in args
	var id1 = itemCap.ID1;
 	var id2 = itemCap.ID2;
 	var id3 = itemCap.ID3;
	var capIDScriptModel = aa.cap.createCapIDScriptModel(id1, id2, id3);
	var result = null;
	result = aa.document.sendEmailAndSaveAsDocument(emailFrom, emailTo, emailCC, templateName, params, capIDScriptModel, reportFile);
	if(result.getSuccess())
	{
		logDebug2("Sent email successfully!");
		return true;
	}
	else
	{
		logDebug2("Failed to send mail. - " + result.getErrorType());
		return false;
	}
}



 function getACARecordParam4Notification(params,acaUrl, vCapId) {

	// pass in a hashtable and it will add the additional parameters to the table



	addParameter(params, "$$acaRecordUrl$$", getACARecordURL(acaUrl,vCapId));

	

	return params;	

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