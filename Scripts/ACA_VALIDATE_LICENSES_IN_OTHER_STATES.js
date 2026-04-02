/*------------------------------------------------------------------------------------------------------/
| Program       : ACA_VALIDATE_LICENSES_IN_OTHER_STATES.js
| Event         : Page Flow script
| SMS           : PRJAUT-2018-01300 - Licences - Licenses In Other States Validation
| Created by    : Tony Ledezma (BSTI)
| Created at    : 01/16/2019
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
var useAppSpecificGroupName = false; // Use Group name when populating App
// Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task
// Specific Info Values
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

var cap = aa.env.getValue("CapModel");
capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");
asiGroups = cap.getAppSpecificInfoGroups();
var AInfo = new Array(); // Create array for tokenized variables
loadAppSpecific4ACA(AInfo); // Add AppSpecific Info
/*------------------------------------------------------------------------------------------------------/
 | Start ACA_VALIDATE_LICENSES_IN_OTHER_STATES
 /-----------------------------------------------------------------------------------------------------*/

if (AInfo["Obtained by"] == "Endorsement" && (appMatch("Licenses/Dentistry/Dental Assistant/Application") ||
        appMatch("Licenses/Athletic Training/Athletic Trainer/Application") ||
        appMatch("Licenses/Audiology/Audiologist/Application") ||
        appMatch("Licenses/Marriage and Family Therapy/Marriage and Fam Ther Ed Ltd/Application") ||
        appMatch("Licenses/Marriage and Family Therapy/Marriage and Family Therapist/Application") ||
        appMatch("Licenses/Massage Therapy/Massage Therapist/Application") ||
        appMatch("Licenses/Nursing Home Administrators/Nursing Home Administrator/Application") ||
        appMatch("Licenses/Psychology/Psychologist/Application") ||
        appMatch("Licenses/Psychology/Psychologist Doc Edu Ltd/Application") ||
        appMatch("Licenses/Psychology/Psychologist Masters Ltd/Application") ||
        appMatch("Licenses/Psychology/Psychologist Doc Temp Ed Ltd/Application") ||
        appMatch("Licenses/Sanitarians/Sanitarian/Application") ||
        appMatch("Licenses/Dentistry/Dental Hygienist/Application") ||
        appMatch("Licenses/Dentistry/Dentist/Application") ||
        appMatch("Licenses/Speech Language Pathology/Speech Language Path/Application") ||
        appMatch("Licenses/Speech Language Pathology/Speech Language Path Edu Ltd/Application") ||
        appMatch("Licenses/Medicine/Medical Doctor/Application") ||
        appMatch("Licenses/Midwifery/Midwife/Application") ||
        appMatch("Licenses/Optometry/Optometrist/Application") ||
        appMatch("Licenses/Osteopathic Medicine Surgery/Osteopathic Physician/Application") ||
        appMatch("Licenses/Pharmacy/Pharmacist/Application") ||
        appMatch("Licenses/Psychology/Psychologist Mstr/ Temp Ed Ltd/Application") ||
        appMatch("Licenses/Pharmacy/Pharmacy Technician/Application") ||
        appMatch("Licenses/Podiatric Medicine Surgery/Podiatrist/Application") ||
        appMatch("Licenses/Veterinary Medicine/Veterinarian/Application") ||
        appMatch("Licenses/Veterinary Medicine/Veterinary Technician/Application"))) {
    var asitArr = getASITable4ACA("LICENSES IN OTHER STATES");
    if (!asitArr || asitArr.length == 0) {
        aa.env.setValue("ErrorCode", "-1");
        aa.env.setValue("ErrorMessage", "Obtaining this license by endorsement requires information on prior held licenses.");
    }
}

if (AInfo["PA Obtained By"] == "Endorsement" && appMatch("Licenses/Physicians Assistant/Physicians Assistant/Application")) {
    var asitArr = getASITable4ACA("LICENSES IN OTHER STATES");
    if (!asitArr || asitArr.length == 0) {
        aa.env.setValue("ErrorCode", "-1");
        aa.env.setValue("ErrorMessage", "Obtaining this license by endorsement requires information on prior held licenses.");
    }
}

if (AInfo["Obtained By"] == "Endorsement" && appMatch("Licenses/Veterinary Medicine/Veterinary Technician/Application")) {
    var asitArr = getASITable4ACA("LICENSES IN OTHER STATES");
    if (!asitArr || asitArr.length == 0) {
        aa.env.setValue("ErrorCode", "-1");
        aa.env.setValue("ErrorMessage", "Obtaining this license by endorsement requires information on prior held licenses.");
    }
}

/*------------------------------------------------------------------------------------------------------/
 | End ACA_VALIDATE_LICENSES_IN_OTHER_STATES
 /-----------------------------------------------------------------------------------------------------*/
function getASITable4ACA(tableName) {
    var gm = null;
    if (String(cap.getClass()).indexOf("CapScriptModel") != -1) {
        gm = cap.getCapModel().getAppSpecificTableGroupModel();
    } else {
        gm = cap.getAppSpecificTableGroupModel();
    }
    if (gm == null) {
        return false;
    }
    var ta = gm.getTablesMap();
    var tai = ta.values().iterator();
    while (tai.hasNext()) {
        var tsm = tai.next();
        if (tsm.rowIndex.isEmpty())
            continue;

        var asitRow = new Array;
        var asitTables = new Array;
        var tn = tsm.getTableName();
        if (tn != tableName) {
            continue;
        }

        var tsmfldi = tsm.getTableField().iterator();
        var tsmcoli = tsm.getColumns().iterator();
        while (tsmfldi.hasNext()) {

            var tcol = tsmcoli.next();
            var tval = tsmfldi.next();

            asitRow[tcol.getColumnName()] = tval;

            if (!tsmcoli.hasNext()) {
                tsmcoli = tsm.getColumns().iterator();
                asitTables.push(asitRow);
                asitRow = new Array;
            }
        }
        return asitTables;
    }
    return false;
}