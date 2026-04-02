/*if (isDPRRecord(appTypeString)) {
	updateTask("Application Intake", "Awaiting Plans", "", "");	

	eval(getScriptText("INCLUDES_DPR_LIBRARY"));
	Dpr.createProjectPlusSubmittal();
}
*/

if (appMatch('Building/Residential/Roofing/NA')) {
	closeTask("Application Intake", "Accepted - Plan Review Not Req", "", "");
	closeTask("Permit Issuance", "Issued", "", "");
        closeTask("Inspection", "Final Inspection Complete", "", "");
        updateAppStatus("Issued", "");
}

if (appMatch('Building/Commercial/New/NA') && AInfo["Total Building Area (Sq. Ft)"] > 0) {
	addFee("BLDGGEN09", "BLDG_GENERAL", "FINAL", AInfo["Total Building Area (Sq. Ft)"], "Y");
}

  //if (appMatch('Building/Residential/Alteration/NA')) {
	//editAppName("Kitchen Renovation");
//}