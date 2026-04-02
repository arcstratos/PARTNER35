if (appMatch('ServiceRequest/Property Maintenance Issue/High Weeds - Grass/NA') ) {

logDebug("Start Routing Service Request");
//closeTask("Intake","Create Enforcement Case", "Automatically routed from online complaint.","");
//eval(getScriptText("UTIL_AUTO_ROUTE_RECORD"));
logDebug("End Routing Service Request");

}

if (appMatch('ServiceRequest/Property Maintenance Issue/High Weeds - Grass/NA') && AInfo["Description of Issue"] != null) {
	editAppName(AInfo["Description of Issue"]);
}

if (appMatch('ServiceRequest/Streets and Sidewalks/Streets/NA') && AInfo["Description of Issue"] != null) {
	editAppName(AInfo["Description of Issue"]);
}

if (appMatch('ServiceRequest/Streets and Sidewalks/Street Signs/NA') && AInfo["Description of Issue"] != null) {
	editAppName(AInfo["Description of Issue"]);
}

if (appMatch('ServiceRequest/Transit Complaint/NA/NA') && AInfo["Bus #"] != null) {
	editAppName("Transit Complaint " + AInfo["Bus #"]);
}


if (appMatch('ServiceRequest/Drainage and Sewer Issue/Drainage and Sewer/NA') && AInfo["Drainage and Sewer Issue Type"] != null) {
	editAppName("Water and Sewer Complaint - " + AInfo["Drainage and Sewer Issue Type"]);
}