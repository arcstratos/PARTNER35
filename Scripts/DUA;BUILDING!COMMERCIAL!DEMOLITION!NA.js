//Plans Distribution
var wfTaskStatusCheck = false;
if (isTaskStatus("Site Plan Review", "Requires Revisions")) {
    var wfTaskStatusCheck = true;
}
logDebug("Workflow Status Check: " + wfTaskStatusCheck);

if ((documentModelArray.size() > 0) && (wfTaskStatusCheck)) {
    for (var index = 0; index < documentModelArray.size(); index++) {
        //Exclude Fire CAD Ordinance documents
        if (documentModelArray.get(index).getDocCategory() == "Revised Planset") {
            // Update workflow task for document to be reviewed
            logDebug("Revised Planset is uploaded");
            var comment = "Updated by DUA event, uploaded revised planset";

            updateTask("Site Plan Review", "Revisions Received", comment, comment);
           
        }
    }
}