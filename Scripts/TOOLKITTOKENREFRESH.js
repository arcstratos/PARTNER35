//@ts-check
/*

Batch Job Script 
Name: ToolkitTokenRefresh
Description: Batch job script to refresh the toolkit token for SDSS and SFTP
Author: Chris Hansen

*/

var SCRIPT_VERSION = "3";
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", null, true));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS", null, true));
eval(getScriptText("INCLUDES_CUSTOM", null, true));

var debug = "";
var showDebug = 1;
var StartDate;

// begin main process
var params = loadEnvVars(true);
var runJob = startJob();

if (runJob) {

    var apiKeyValues = LookUpStandardChoice("APIKey");
    var constructCode = apiKeyValues["constructApiCode"] || "";
    var env = apiKeyValues["constructApiEnv"] || "";
    var refreshUrl = apiKeyValues["SDSS_REFRESH"];
    if (typeof refreshUrl == "undefined" || refreshUrl == null || refreshUrl == "") {
        refreshUrl = "https://sdss.azurewebsites.net/Api/RefreshToken";
        logDebug("apiKey standard choice is missing the SDSS_REFRESH key. Using the default URL of " + refreshUrl);
    }

    if (constructCode != "" && env != "") {
        var url = refreshUrl + "?constructApiCode=" + constructCode + "&environment=" + env;
        var httpGetResult = httpGet(url);
        logDebug(httpGetResult);
    } else {
        logDebug("one of the following values is missing or not set in the APIKey standard choice: constructApiCode, constructApiEnv.");
    }

    if (params["UpdateApiKey"]) {
        logDebug("Updating apiKey standard choice keyValue.");
        var newKeyValue = randomString(32, '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');
        addOrEditStandardChoiceItemValue("APIKey", "keyValue", newKeyValue);
    }
}

endJob();

// end main process


// begin custom batch job functions

function addOrEditStandardChoiceItemValue(stdChoice, stdValue, stdDesc) {
    var bizDomScriptResult = aa.bizDomain.getBizDomainByValue(stdChoice, stdValue);
    if (bizDomScriptResult.getSuccess()) {
        var bizDomainScriptModel = bizDomScriptResult.getOutput();
        var BizDomainModel = bizDomainScriptModel.getBizDomain()
        BizDomainModel.setDescription(stdDesc);
        BizDomainModel.setAuditStatus("A")
        var editResult = aa.bizDomain.editBizDomain(BizDomainModel);
        if (editResult.getSuccess()) {
            logDebug("On standard choice '" + stdChoice + "' , the value '" + stdValue + "' exists, modifying the description to '" + stdDesc + "'.");
        } else {
            logDebug("**ERROR editing standard choice item value:" + editResult.getErrorMessage());
            return false;
        }
    } else {
        var bizDomScriptResult = aa.bizDomain.createBizDomain(stdChoice, stdValue, "A", stdDesc)
        if (bizDomScriptResult.getSuccess()) {
            logDebug("On standard choice '" + stdChoice + "' , adding new value '" + stdValue + "' and description '" + stdDesc + "'.");
        } else {
            logDebug("**ERROR creating standard choice item value:" + bizDomScriptResult.getErrorMessage());
            return false;
        }
    }
    return true;
}


function randomString(length, chars) {
    var result = '';
    for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
    return result;
}

function httpGet(url) {
    var title = "httpGet(): ";

    if (typeof url == "undefined" || url == null || url == "") {
        logDebug(title + "URL can't be undefined, null, or blank.");
        return null;
    }

    var getResult = aa.httpClient.get(url);
    if (!getResult.getSuccess()) {
        aa.print(title + "Error in HTTP GET: " + getResult.getErrorMessage());
        return null;
    }
    logDebug(title + "aa.httpClient.get was successful.");
    var get = getResult.getOutput();

    return get;
}

/**
 * Looks up a standard choice and returns the standard choice value/desc
 * in name/value pair in a JSON array. Access the 
 * description value with object[value]. 
 * @example var scArray = LookupCSLB();
 * @example var descr = scArray[value];
 * @param {string} stdChoice name of standard choice.
 *
 * @return {Array}  array object with the value as the index. 
 */
function LookUpStandardChoice(stdChoice) {
    var title = "LookUpStandardChoice(): ";

    var retArray = [];
    var bizDomainResult = aa.bizDomain.getBizDomain(stdChoice);
    var bizDomain;
    if (bizDomainResult.getSuccess()) {
        bizDomain = bizDomainResult.getOutput().toArray();
    } else {
        return retArray;
    }

    var bizDomainLen = bizDomain.length;
    for (var i = 0; i < bizDomainLen; i++) {
        if (bizDomain[i].auditStatus == "A") {
            retArray[bizDomain[i].bizdomainValue] = bizDomain[i].description;
        }
    }

    return retArray;
}

// end custom batch job functions


// begin standard batch job functions

/**
 * function to close out the batch job with logging.
 *
 * @return {void} 
 */
function endJob() {
    var endDate = new Date();

    var elapsed = Number(endDate) - Number(StartDate);
    var elapsed = elapsed / 1000;

    logDebug(" ");
    logDebug("==========");
    logDebug("Batch job ended on " + endDate);
    logDebug("Batch job elapsed time: " + elapsed);

    aa.env.setValue("ScriptReturnCode", "0");
    aa.env.setValue("ScriptReturnMessage", debug);

    return;
}

/**
 * function to start the batch job with debug output for logging.
 *
 * @return {boolean} flag indicating whether the batch job was started 
 * successfully or not.
 */
function startJob() {
    // update global variable with start of batch job
    StartDate = new Date();

    var batchJobName = "" + aa.env.getValue("BatchJobName");
    var batchJobId = 0;
    var batchJobIdResult = aa.batchJob.getJobID();
    var runJob = false;
    if (batchJobIdResult.getSuccess()) {
        batchJobId = batchJobIdResult.getOutput();
        runJob = true;
        logDebug("Batch job " + batchJobName + " (" + batchJobId + ")");
        logDebug("Batch job begun on " + StartDate);
        logDebug("==========");
        logDebug(" ");
    } else {
        logDebug("Batch job not found. Message = " + batchJobIdResult.getErrorMessage());
    }

    return runJob;
}

/**
 * Function to retrieve a script's text. If the useProductScripts is set to 
 * true function retrieves the master script otherwise function retrieves the 
 * text of the business script.
 *
 * @param {string} vScriptName - script name
 * @param {string} servProvCode - service provider code. If null, function 
 * defaults to the current service provider code
 * @param {boolean} useProductScripts - flag to indicate whether to retrieve 
 * from master scripts or business scripts
 * @return {string} text of the script 
 */
function getScriptText(vScriptName, servProvCode, useProductScripts) {
    if (!servProvCode) servProvCode = aa.getServiceProviderCode();
    vScriptName = vScriptName.toUpperCase();
    var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
    try {
        if (useProductScripts) {
            var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
        }
        else {
            var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(), vScriptName, "ADMIN");
        }
        return emseScript.getScriptText() + "";
    }
    catch (err) {
        return "";
    }
}

/**
 * Loads all of the environment variables and returns the variables in an 
 * array where the key is the environment variable name and value is the value
 * of the environment variable.
 * 
 * @param {boolean} logFlag - flag to indicate whether to log the parameters as they are
 * loaded
 *
 * @return {Array} array of environment variables with the variable name as the
 * key. 
 */
function loadEnvVars(logFlag) {
    var newArr = [];
    var params = aa.env.getParamValues();
    var keys = params.keys();
    var key = null;
    while (keys.hasMoreElements()) {
        key = keys.nextElement();
        var keyValue = aa.env.getValue(key);
        newArr[key] = keyValue;
        if (logFlag) {
            logDebug("Loaded parameter " + key + " = " + keyValue);
        }
    }
    return newArr;
}

function exploreObject(objExplore) {
    logDebug("Methods:");
    for (var x in objExplore) {
        try {
            if (typeof (objExplore[x]) === "function") {
                logDebug("<font color=blue><u><b>" + x + "</b></u></font> ");
                logDebug("   " + objExplore[x] + "<br>");
            }
        } catch (err) {
            logDebug("exploreObject(): **ERROR** in Functions: " + err.Message);
        }
        var counter = objExplore.length;
    }

    logDebug("");
    logDebug("Properties:");
    for (var y in objExplore) {
        try {
            if (typeof (objExplore[y]) !== "function") {
                logDebug("  <b> " + y + ": </b> " + objExplore[y]);
            }
        } catch (err) {
            logDebug("exploreObject(): **ERROR** in Properties: " + err.Message);
        }
    }
}

// end standard batch job functions