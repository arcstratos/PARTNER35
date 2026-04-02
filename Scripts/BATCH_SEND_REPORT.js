/*------------------------------------------------------------------------------------------------------/
| Script Name			: BATCH_SEND_REPORT
| Event					: Batch
| Description   		: Send Email with Report output
| Author				: Jeremy Aquino
| Date					: 02.19.2021
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
|
| START: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
var emailText = "";
var message = "";
var showDebug = false;	
var showMessage = false;
var br = "<br>";
var error = "";

/*------------------------------------------------------------------------------------------------------/
| BEGIN Includes
/------------------------------------------------------------------------------------------------------*/
SCRIPT_VERSION = 3.0;
eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getMasterScriptText("INCLUDES_ACCELA_GLOBALS"));
eval(getScriptText("INCLUDES_BATCH"));
eval(getMasterScriptText("INCLUDES_CUSTOM"));

function getScriptText(vScriptName) {
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(), vScriptName, "ADMIN");
	return emseScript.getScriptText() + "";
}

function getMasterScriptText(vScriptName) {
    vScriptName = vScriptName.toUpperCase();
    var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
    var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
    return emseScript.getScriptText() + "";
}
/*------------------------------------------------------------------------------------------------------/
|
| END: USER CONFIGURABLE PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/

try {

showDebug = true;
showMessage = false;
if (String(aa.env.getValue("showDebug")).length > 0) {
	showDebug = aa.env.getValue("showDebug").substring(0, 1).toUpperCase().equals("Y");
}
override = "function logDebug(dstr){ if(showDebug) { aa.print(dstr); emailText+= dstr + \"<br>\"; } }";
eval(override);

var currentUserID = "ADMIN"
sysDate = aa.date.getCurrentDate();
batchJobResult = aa.batchJob.getJobID();
batchJobName = "" + aa.env.getValue("BatchJobName");
batchJobID = 0;
if (batchJobResult.getSuccess()) {
	batchJobID = batchJobResult.getOutput();
	logDebug("Batch Job " + batchJobName + " Job ID is " + batchJobID);
} else {
	logDebug("Batch job ID not found " + batchJobResult.getErrorMessage());
}

/*----------------------------------------------------------------------------------------------------/
|
| Start: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/

var debugEmail = getParam("debugEmail");    //email to receive batch job debug result
var emailFrom = getParam("emailFrom");
var emailTo = getParam("emailTo");
var emailCC = getParam("emailCC");
var emailTemplate = getParam("emailTemplate");
var reportName = getParam("reportName");
var module = getParam("module");

//var lookBehindDays = getParam("lookBehindDays");    //Number of days behind to set the date for report parameter, -1 = yesterday



//test parameters
/*
var debugEmail = "jaquino@accela.com"; 

var emailFrom = "sccCOVIDconcerns@ceo.sccgov.org";
var emailTo = "jaquino@accela.com";
var emailCC = "jaquino@accela.com";
var emailTemplate = "COVID19_CMP_CONFIRMATION"
var reportName = "Test";
var module = "COVID19";

var lookBehindDays = -1;
*/

    
/* ----------------------------------------------------------------------------------------------------/
|
| End: BATCH PARAMETERS
|
/------------------------------------------------------------------------------------------------------*/
reportAttach = true;

var startDate = new Date();
var startTime = startDate.getTime(); // Start timer
var systemUserObj = aa.person.getUser("ADMIN").getOutput();

//var setDate =  dateAdd(null,(lookBehindDays));

//logDebug("setDate = " + setDate);

/*------------------------------------------------------------------------------------------------------/
| <===========Main=Loop================>
|
/-----------------------------------------------------------------------------------------------------*/

logDebug("Start of Job");

} catch (err) {
	logDebug("ERROR: " + err.message + " In " + batchJobName + " Line " + err.lineNumber);
	logDebug("Stack: " + err.stack);
}

try {
	mainProcess();

logDebug("End of Job: Elapsed Time : " + elapsed() + " Seconds");

if (debugEmail.length)
	aa.sendMail("noreply@accela.com", debugEmail, "", batchJobName + " Results", emailText);

} catch (err) {
	logDebug("ERROR: " + err.message + " In " + batchJobName + " Line " + err.lineNumber);
	logDebug("Stack: " + err.stack);
}

/*------------------------------------------------------------------------------------------------------/
| <===========END=Main=Loop================>
/-----------------------------------------------------------------------------------------------------*/

function mainProcess() {

    var emailParameters = aa.util.newHashtable();

    var reportParameters = aa.util.newHashMap();
    //reportParameters.put("Date", setDate);
    
        // Step 1.  Get Report Model by ReportName
		logDebug("Step 1.  Get Report Model by ReportName");
		var reportInfoResult = aa.reportManager.getReportInfoModelByName(reportName);
		if(reportInfoResult.getSuccess() == false) {
			// Notify adimistrator via Email, for example
			logError("Could not found this report " + reportName);		
			return false;
		}
		
		// Step 2. Initialize report
		logDebug("Step 2. Initialize report");
		report = reportInfoResult.getOutput();
		report.setModule(module);
		report.setReportParameters(reportParameters);
		
		
		// Step 3. Run report
		logDebug("Step 3. Run report");
		var reportResult = aa.reportManager.getReportResult(report);
		if(reportResult.getSuccess() == false){
			// Notify adimistrator via Email, for example
			logError("Could not get report from report manager normally, error message please refer to (" + capIDString +"): " + reportResult.getErrorType() + ":" + reportResult.getErrorMessage());		
			return false;
		}
		

		//Step 4. Store Report File to harddisk
		logDebug("Step 4. Storing Report File to harddisk");
		reportResult = reportResult.getOutput();
	    var reportFileResult = aa.reportManager.storeReportToDisk(reportResult);
		if(reportFileResult.getSuccess() == false) {
			// Notify adimistrator via Email, for example
			logDebug("The application does not have permission to store this temporary report " + reportName);		
		}


		//Step 4a. Get the document that was created from the record and generate params for notification
		var reportFileName = reportResult.getName();

		// Step 5. Send Report via Email
        logDebug("Step 5. Send Report via Email - reportFileName = " + reportFileName);
	    var reportFile = reportFileResult.getOutput();

    
		var rFiles = [];
		if(matches(reportAttach,true,"true")){
			rFiles.push(reportFile);
		}
		if (!matches(emailTo,null,"",undefined)) {
			var result = null;
			result = aa.document.sendEmailByTemplateName(emailFrom, emailTo, emailCC, emailTemplate, emailParameters, rFiles);
			if(result.getSuccess())
			{
				logDebug("Sent email successfully!");
				//return true;
			}
			else
			{
				logError("Failed to send mail. - " + result.getErrorType());
				//return false;
			}		
		} else {
			logError("No email address available.");
			//return false;
		}		

} // mainProcess

// custom processing functions go here


/*
|  some standard helper functions
*/  
function getParam(pParamName) //gets parameter value and logs message showing param value
{
	var ret = "" + aa.env.getValue(pParamName);
	// logDebug("Parameter : " + pParamName + " = " + ret);
	return ret;
}
function elapsed() {
	var thisDate = new Date();
	var thisTime = thisDate.getTime();
	return ((thisTime - startTime) / 1000)
}

function logDebug(dstr) {
	aa.print(dstr + "\n")
	aa.debug(aa.getServiceProviderCode() + " : " + aa.env.getValue("CurrentUserID"), dstr)
}

function logError(dstr) {
	error += dstr + br;
	logDebug(dstr);
}

function matches(eVal,argList) {
   for (var i=1; i<arguments.length;i++)
   	if (arguments[i] == eVal)
   		return true;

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
