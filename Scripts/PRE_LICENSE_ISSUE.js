/*******************************************************************************
* Validate the record is ready for Issuance
*/

var thisScript = "PRE_LICENSE_ISSUE";
try {
	function logDebugLocal(str) {logDebug("--"+thisScript+": " + str)}
	logDebugLocal("Begin PRESCRIPT...");

	eval(getScriptText("INCLUDES_RECORD", null, false));
	////// Check for Existing Parent License
	var appRecord = new Record(capId);
	var appRecordTypeArray = appRecord.getCapType().toString().split("/");
	var licList = appRecord.getParents(appRecordTypeArray[0] + "/" + appRecordTypeArray[1] + "/" + appRecordTypeArray[2] + "/License", null, "R");
	if (licList.length > 0) {
		logDebug("Parent license '" + appRecordTypeArray[0] + "/" + appRecordTypeArray[1] + "/" + appRecordTypeArray[2] + "/License' already exists. Not creating duplicate.");
		cancelCfgExecution = true;
	}
	

	// Validate Real Estate Broker Company <-> Prin Assoc Broker relationship requirement
	if (appMatch("Licenses/Real Estate/Broker Company/Application", capId)) {
		var BrokerCompanyObject = new RealEstate_BrokerCompanyObject(capId);
		if (!BrokerCompanyObject.isCompanyReadyToIssue()) {
			logDebug("Broker Company does not meet requirements for issuance (Workflow rules defined in CONF_CUSTOM_RULES_WORKFLOW_ISSUACE)");
			cancelCfgExecution = true;
		}
	}

	else if (appMatch("Licenses/Real Estate/Prin Associate Broker/Application", capId)) {
		var PrinAssociateBrokerObject = new RealEstate_PrinAssociateBrokerObject(capId);
		if (!PrinAssociateBrokerObject.isReadyToIssue()) {
			logDebug("Principal Associate Broker does not meet requirements for issuance (Workflow rules defined in CONF_CUSTOM_RULES_WORKFLOW_ISSUACE)");
			cancelCfgExecution = true;
		}
		else {
			// Principal Associate Broker is ready to Issue
			var brokerCompanyId = PrinAssociateBrokerObject.getEmployerCapId();
			if (brokerCompanyId == null) {
				logDebug("Invalid Broker Company specifed for Principal Associate Broker " + capId.getCustomID());
				cancelCfgExecution = true;
			}
			else {
				BrokerCompanyObject = new RealEstate_BrokerCompanyObject(brokerCompanyId);

				if (!BrokerCompanyObject.isCompanyLicenseValidForPrinAssocBroker()) {
					cancelCfgExecution = true;

					if (BrokerCompanyObject.isCompanyReadyToIssue()) {
						logDebug("Broker Company Needs to Issue - triggering Broker Company Issuance " + BrokerCompanyObject.capID.getCustomID());
						BrokerCompanyObject.triggerWorkflowIssuance();
					}
					else {
						logDebug("Broker Company is not ready to issue.");
					}
				}
			}
		}
	}

	// Validate the Workflow updates have occured for Issuance (rules based on Worflow Process)
	else if (!cancelCfgExecution && !isWorkflowCompleteForLicenseIssuance()) {
		logDebug("Record does not meet the Worklfow requirements for issuance (rules defined in CONF_CUSTOM_RULES_WORKFLOW_ISSUACE)");
		cancelCfgExecution = true;
	}

	
} catch (err) {
  logDebug("ERROR: An error occured in "+thisScript+": " + err.message + " at line " + err.lineNumber);
}
