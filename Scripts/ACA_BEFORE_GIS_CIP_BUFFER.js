/*------------------------------------------------------------------------------------------------------/
| Program : ACA_BEFORE_GIS_CIP_BUFFER.js
| Event   : ACA_Before Event
|
| Pageflow script to do buffer check if in within close proximity to active CIP zone 
|
| Client  : N/A
| Action# : N/A
|
| Notes   :
|
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
| START User Configurable Parameters
|
/------------------------------------------------------------------------------------------------------*/
var showMessage = false;     // Set to true to see results in popup window
var showDebug = false;       // Set to true to see debug messages in popup window
var useAppSpecificGroupName = false; // Use Group name when populating App Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task Specific Info Values
var preExecute = "PreExecuteForBeforeEvents"
var controlString = "ACA_BEFORE_GIS_CIP_BUFFER";		// Standard choice for control
var documentOnly = false;						// Document Only -- displays hierarchy of std choice steps
var disableTokens = false;						// turn off tokenizing of std choices (enables use of "{} and []")
/*------------------------------------------------------------------------------------------------------/
| END User Configurable Parameters
/------------------------------------------------------------------------------------------------------*/
var cancel = false;
var startDate = new Date();
var startTime = startDate.getTime();
var message = "";                                                                                             // Message String
var messageE = "";                                                                                             // Message String
var debug = "";                                                                                                  // Debug String
var br = "<BR>";                                                                                                // Break Tag

var useSA = false;
var SA = null;
var SAScript = null;
var bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_FOR_EMSE");
if (bzr.getSuccess() && bzr.getOutput().getAuditStatus() != "I") {
    useSA = true;
    SA = bzr.getOutput().getDescription();
    bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_INCLUDE_SCRIPT");
    if (bzr.getSuccess()) { SAScript = bzr.getOutput().getDescription(); }
}

if (SA) {
    eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS", SA));
    eval(getMasterScriptText(SAScript, SA));
}
else {
    eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS"));
}

eval(getMasterScriptText("INCLUDES_CUSTOM"));

function getMasterScriptText(vScriptName) {
    vScriptName = vScriptName.toUpperCase();
    var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
    var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
    return emseScript.getScriptText() + "";
}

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

var cap = aa.env.getValue("CapModel");
var capId = cap.getCapID();
var servProvCode = capId.getServiceProviderCode()                                      // Service Provider Code
var publicUser = false;
var currentUserID = aa.env.getValue("CurrentUserID");
if (currentUserID.indexOf("PUBLICUSER") == 0) { currentUserID = "ADMIN"; publicUser = true }  // ignore public users
var capIDString = capId.getCustomID();                                                                 // alternate cap id string
var systemUserObj = aa.person.getUser(currentUserID).getOutput();  // Current User Object
var appTypeResult = cap.getCapType();
var appTypeString = appTypeResult.toString();                                  // Convert application type to string ("Building/A/B/C")
var appTypeArray = appTypeString.split("/");                                      // Array of application type string
var currentUserGroup;
var currentUserGroupObj = aa.userright.getUserRight(appTypeArray[0], currentUserID).getOutput()
if (currentUserGroupObj) currentUserGroup = currentUserGroupObj.getGroupName();
var capName = cap.getSpecialText();
var capStatus = cap.getCapStatus();
var sysDate = aa.date.getCurrentDate();
var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "");
var parcelArea = 0;

var estValue = 0; var calcValue = 0; var feeFactor			// Init Valuations
var valobj = aa.finance.getContractorSuppliedValuation(capId, null).getOutput();	// Calculated valuation
if (valobj.length) {
    estValue = valobj[0].getEstimatedValue();
    calcValue = valobj[0].getCalculatedValue();
    feeFactor = valobj[0].getbValuatn().getFeeFactorFlag();
}

var balanceDue = 0; var houseCount = 0; feesInvoicedTotal = 0;		// Init detail Data
var capDetail = "";
var capDetailObjResult = aa.cap.getCapDetail(capId);			// Detail
if (capDetailObjResult.getSuccess()) {
    capDetail = capDetailObjResult.getOutput();
    var houseCount = capDetail.getHouseCount();
    var feesInvoicedTotal = capDetail.getTotalFee();
    var balanceDue = capDetail.getBalance();
}


var AInfo = new Array();                                                                               // Create array for tokenized variables

loadTaskSpecific(AInfo);      // Add task specific info
loadParcelAttributes(AInfo);      // Add parcel attributes
loadAddressAttributes4ACA(AInfo);
loadAppSpecific4ACA(AInfo);       // Add AppSpecific Info
//loadASITables4ACA();

logDebug("<B>EMSE Script Results for " + capIDString + "</B>");
logDebug("capId = " + capId.getClass());
logDebug("cap = " + cap.getClass());
logDebug("currentUserID = " + currentUserID);
logDebug("currentUserGroup = " + currentUserGroup);
logDebug("systemUserObj = " + systemUserObj.getClass());
logDebug("appTypeString = " + appTypeString);
logDebug("capName = " + capName);
logDebug("capStatus = " + capStatus);
logDebug("sysDate = " + sysDate.getClass());
logDebug("sysDateMMDDYYYY = " + sysDateMMDDYYYY);
logDebug("parcelArea = " + parcelArea);
logDebug("estValue = " + estValue);
logDebug("calcValue = " + calcValue);
logDebug("feeFactor = " + feeFactor);

logDebug("houseCount = " + houseCount);
logDebug("feesInvoicedTotal = " + feesInvoicedTotal);
logDebug("balanceDue = " + balanceDue);
for (xx in AInfo) {
    logDebug(xx + ": " + AInfo[xx]);
}


/*------------------------------------------------------------------------------------------------------/
| <===========Main=Loop================>
|
/-----------------------------------------------------------------------------------------------------*/
try {
    var streetIDs = getAppSpecific("LocationID");
    var gisobjectsIdsArray = streetIDs.split(",")
    for (var index = 0; index < gisobjectsIdsArray.length; index++) {
        addGISObject("STDDEMOV2", "Road Centerlines", gisobjectsIdsArray[index]);
    }

    gisArray = getGISBufferInfo('STDDEMOV2', 'Capital Improvement Projects', 500, 'ProjectName', 'Type', 'Location', 'EndDate');

    // Log the result and count
    xcount = gisArray.length;
    logDebug("GIS buffer info retrieved. Array contents: " + JSON.stringify(gisArray));
    logDebug("Number of GIS records found: " + xcount);

    if (xcount > 0) {
        logDebug("Processing " + xcount + " GIS records...");
        for (x in gisArray) {
            logDebug("Processing GIS record #" + x + ": " + JSON.stringify(gisArray[x]));

            var projectName = gisArray[x]['ProjectName'];
            logDebug("Project Name: " + projectName);
            var projectLocation = gisArray[x]['Location'];
            logDebug("Project Location: " + projectLocation);
            var projectType = gisArray[x]['Type'];
            logDebug("Project Type: " + projectType);
            var projectEnd = gisArray[x]['EndDate'];
            logDebug("Project End: " + projectEnd);

        }
        showMessage = true;
        cancel = true;
        comment("Selected street segment is in close proximity of the Active Capital Improvement Project " + projectName + " - " + projectLocation + " - " + projectType + ". Anticipated Construction End is " + projectEnd + ". Your application will be reviewed by Public Works Department to avoid conflict with the active City Project");
        logDebug("Finished processing all GIS records.");
    } else {
        logDebug("No GIS records found (xcount = 0). Skipping processing.");
    }

} catch (err) {
    logDebug("An error occurred in ACA_BEFORE_GIS_CIP_BUFFER: " + err)
}

/*------------------------------------------------------------------------------------------------------/
| <===========END=Main=Loop================>
/-----------------------------------------------------------------------------------------------------*/

if (debug.indexOf("**ERROR") > 0) {
    aa.env.setValue("ErrorCode", "1");
    aa.env.setValue("ErrorMessage", debug);
}
else {
    if (cancel) {
        aa.env.setValue("ErrorCode", "1");
        if (showMessage) aa.env.setValue("ErrorMessage", message);
        if (showDebug) aa.env.setValue("ErrorMessage", debug);
    }
    else {
        aa.env.setValue("ErrorCode", "0");
        if (showMessage) aa.env.setValue("ErrorMessage", message);
        if (showDebug) aa.env.setValue("ErrorMessage", debug);
    }
}

/*------------------------------------------------------------------------------------------------------/
| <===========External Functions (used by Action entries)
/------------------------------------------------------------------------------------------------------*/

function addGISObject(gisServiceName, gisLayerName, gisID) {
    var thisCap = null;
    if (arguments.length > 3)
        thisCap = arguments[3];
    else
        thisCap = capId;
    var retval = aa.gis.addCapGISObject(thisCap, gisServiceName, gisLayerName, gisID);
    if (retval.getSuccess()) {
        logDebug("(addGISObject) Successfully added GIS object: " + gisLayerName + "ID: " + gisID);
        return true;
    } else {
        logDebug("(addGISObject) **ERROR: Could not add GIS Object. Reason is: " + retval.getErrorType() + ":" + retval.getErrorMessage());
        return false;
    }
}