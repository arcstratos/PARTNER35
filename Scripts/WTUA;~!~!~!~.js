// *** BEGIN TIME ACCOUNTING SOLUTION ***
// time account review sets
//assignTimeReviewSets(capId);

// time accounting billing
if (wfTask == "Time Entry Review" && wfStatus == "Approved") {
        assessTimeAccountingFees(capId);
}
// *** END TIME ACCOUNTING SOLUTION ***

if (appMatch('PublicWorks/Fire Hydrant/Contractor Use/Permit') && wfTask == "Permit Issuance" && wfStatus == "Issued") {
     scheduleInspection("Pumping Procedure", 3);
     scheduleInspectDate("Final Inspection", AInfo["Date To Be Used To"])
}

if (appMatch('Cannabis/Hemp/Cultivation/Application') && wfTask == "Appeal" && wfStatus == "Denied") {
     deactivateTask("Background Check")
}

if (appMatch('Cannabis/Entity/Prequalification/Application')) {
     logDebug("TEST");
     logDebug(loadASITable(MJLICENSURETYPE));
     logDebug(getASITable(MJLICENSURETYPE));
}

if (AInfo["How many dogs do you own?"] > 3 && wfStatus == "Accepted for Review") {
	addStdCondition("Animal Control ", "Need a Kennel Permit");
}

if (appMatch('Planning/Rezoning/NA/NA') && wfTask == "Permits Issued" && wfStatus == "Permits Issued") {
	createChild("Building","Residential","New","NA","Residential New Construction Permit");
        createChild("Building","Grading","NA","NA","Wetland Permit");
}