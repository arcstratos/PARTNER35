/**
 * Workflow automation for all Service Requests
 * @namespace WTUA:ServiceRequest///
 * @requires INCLUDES_CRM
 */

eval(getScriptText("INCLUDES_CRM", null, false));

logDebug("*** BEGIN process_WF_JSON_Rules for CRM (ServiceRequest) ***");
// execute workflow propagation rules
process_WF_JSON_Rules(capId, wfTask, wfStatus);
logDebug("*** FINISH process_WF_JSON_Rules for CRM (ServiceRequest) ***");

if(wfStatus == "Create Enforcement Case") {
        logDebug("Start Routing Service Request");
	eval(getScriptText("UTIL_AUTO_ROUTE_RECORD"));
        logDebug("End Routing Service Request");
}

if(wfStatus == "Create Work Order") {
        logDebug("Start Routing Service Request");
	eval(getScriptText("UTIL_AUTO_ROUTE_RECORD"));
        logDebug("End Routing Service Request");
}

if(wfStatus == "City not Responsible") {
closeTask("Final Notification","Notice Sent","","");
}
