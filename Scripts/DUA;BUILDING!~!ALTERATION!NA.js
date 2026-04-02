//Plans Distribution
var wfTaskStatusCheck = false;
if (isTaskStatus("Plans Distribution", "Revisions Required")) {
    var wfTaskStatusCheck = true;
}

if ((documentModelArray.size() > 0) && (wfTaskStatusCheck) && (publicUser)) {
    for (var index = 0; index < documentModelArray.size(); index++) {
        //Exclude Fire CAD Ordinance documents
        if (documentModelArray.get(index).getDocCategory() == "Revised Planset") {
            // Update workflow task for document to be reviewed
            var comment = "Updated by DUA event, uploaded revised planset";

            updateTask("Plans Distribution", "Revisions Received", comment, comment);
           
        }
    }
}