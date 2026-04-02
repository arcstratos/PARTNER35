/*------------------------------------------------------------------------------------------------------/
| Program : ACA_PARENT_LIC_NUMBER_AUTO_POPULATION.js
| Event : Page Flow script
| SMS : PRJAUT-2018-01192 - Parent License Number Auto Population
| Created by : Asma'a Taijoon
| Created at : 30/10/2018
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
var capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");
var parentId = cap.getParentCapID();

/*------------------------------------------------------------------------------------------------------/
 | Start Parent License Number Auto Population
 /-----------------------------------------------------------------------------------------------------*/

if (parentId != null && parentId != "") {
    var ASIField = "";
    var licRecordNumber = parentId.getCustomID();
    var olduseAppSpecificGroupName;
    /*
     * Title : Parent License Number Auto Population
     * Date : 30/10/2018
     * Task-ID:
     * PRJAUT-2018-01192 US #6
     */
    if (appMatch("Licenses/Barbers/Barber Inst/Application")) {
        ASIField = "ACTIVE BARBER LICENSE.Active Barber License";

        var childs = getChildren("Licenses/Barbers/Barber Student Inst/License", parentId) || [];
        if (childs.length > 0) {
            var childId = childs[0];
            var childAltId = childId.getCustomID();
            olduseAppSpecificGroupName = useAppSpecificGroupName;
            useAppSpecificGroupName = true;
            editAppSpecific4ACA("ACTIVE BARBER STU INST LICENSE.Active Barber Stu Inst License", childAltId);
            useAppSpecificGroupName = olduseAppSpecificGroupName;
        }
    } else if (appMatch("Licenses/Barbers/Barber Student Inst/Application")) {
        ASIField = "ACTIVE BARBER LICENSE.Active Barber license";
    } else
        /*
         * Title : Parent License Number Auto Population
         * Date : 30/10/2018
         * Task-ID: PRJAUT-2018-01192 US #5
         */
        if (appMatch("Licenses/Cosmetology/Nat Hair Cultivation Ltd Inst/Application")) {
            ASIField = "ACTIVE NHC LICENSE.Active Natural Hair Culturist License";
        } else
            /*
             * Title : Parent License Number Auto Population
             * Date : 30/10/2018
             * Task-ID:PRJAUT-2018-01192 US #4
             */
            if (appMatch("Licenses/Cosmetology/Esthetician Ltd Inst/Application")) {
                ASIField = "ACTIVE ESTH LICENSE.Active Esthetician License";
            } else
                /*
                 * Title : Parent License Number Auto Population
                 * Date : 30/10/2018
                 * Task-ID:PRJAUT-2018-01192 US #3
                 */
                if (appMatch("Licenses/Cosmetology/Manicuring Ltd Inst/Application")) {
                    ASIField = "ACTIVE MANI LICENSE.Active Manicurist License";
                } else
                    /*
                     * Title : Parent License Number Auto Population
                     * Date : 30/10/2018
                     * Task-ID: PRJAUT-2018-01192 US #2
                     */
                    if (appMatch("Licenses/Cosmetology/Electrology Ltd Inst/Application")) {
                        ASIField = "ACTIVE ELEC LICENSE.Active Electrologist License";
                    } else
                        /*
                         * Title : Parent License Number Auto Population
                         * Date : 30/10/2018
                         * Task-ID: PRJAUT-2018-01192 US #1
                         */
                        if (appMatch("Licenses/Cosmetology/Cosmetology Ltd Inst/Application")) {
                            ASIField = "ACTIVE COS LICENSE.Active Cosmetology license";
                        } else
                            /*
                             * Title  : Cosmetology Limited License Number Population
                             * Date   : 16/12/2018
                             * Task-ID: PRJAUT-2018-01207 US#1
                             */
                            if (appMatch("Licenses/Cosmetology/Cosmetology Inst/Application") && appMatch("Licenses/Cosmetology/Cosmetology Ltd Inst/License", parentId)) {
                                ASIField = "COSI RELATED LICENSES.Cos Ltd Inst License";
                            } else
                                /*
                                 * Title : Parent License Number Auto Population
                                 * Date : 12/23/2018
                                 * Task-ID: PRJAUT-2018-01192 US #13
                                 */
                                if (appMatch("Licenses/Cosmetology/Cosmetology Inst/Application") && appMatch("Licenses/Cosmetology/Cosmetologist/License", parentId)) {
                                    ASIField = "COSI RELATED LICENSES.Active Cosmetology License";

                                    var childs = getChildren("Licenses/Cosmetology/Cosmetology Ltd Inst/License", parentId) || [];
                                    if (childs.length > 0) {
                                        var childId = childs[0];
                                        var childAltId = childId.getCustomID();
                                        olduseAppSpecificGroupName = useAppSpecificGroupName;
                                        useAppSpecificGroupName = true;
                                        editAppSpecific4ACA("COSI RELATED LICENSES.Cos Ltd Inst License", childAltId);
                                        useAppSpecificGroupName = olduseAppSpecificGroupName;
                                    }
                                } else
                                    /*
                                     * Title  : Cosmetology Limited License Number Population
                                     * Date   : 16/12/2018
                                     * Task-ID: PRJAUT-2018-01207 US#3
                                     */
                                    if (appMatch("Licenses/Cosmetology/Electrology Inst/Application") && appMatch("Licenses/Cosmetology/Electrology Ltd Inst/License", parentId)) {
                                        ASIField = "ELECI RELATED LICENSES.Elec Ltd Inst License";
                                    } else
                                        /*
                                         * Title : Parent License Number Auto Population
                                         * Date : 12/23/2018
                                         * Task-ID: PRJAUT-2018-01192 US #16
                                         */
                                        if (appMatch("Licenses/Cosmetology/Electrology Inst/Application") && appMatch("Licenses/Cosmetology/Electrologist/License", parentId)) {
                                            ASIField = "ELECI RELATED LICENSES.Active Electrologist License";
                                            var childs = getChildren("Licenses/Cosmetology/Electrology Ltd Inst/License", parentId) || [];
                                            if (childs.length > 0) {
                                                var childId = childs[0];
                                                var childAltId = childId.getCustomID();
                                                olduseAppSpecificGroupName = useAppSpecificGroupName;
                                                useAppSpecificGroupName = true;
                                                editAppSpecific4ACA("ELECI RELATED LICENSES.Elec Ltd Inst License", childAltId);
                                                useAppSpecificGroupName = olduseAppSpecificGroupName;
                                            }
                                        }
    olduseAppSpecificGroupName = useAppSpecificGroupName;
    useAppSpecificGroupName = true;
    editAppSpecific4ACA(ASIField, licRecordNumber);
    useAppSpecificGroupName = olduseAppSpecificGroupName;
}
/*------------------------------------------------------------------------------------------------------/
 | End Parent License Number Auto Population
 /-----------------------------------------------------------------------------------------------------*/