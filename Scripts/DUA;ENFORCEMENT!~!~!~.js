var wfTaskStatusCheck = false;
if (isTaskStatus("Issue Citation", "Issued")) {
    var wfTaskStatusCheck = true;
}

if ((documentModelArray.size() > 0) && (wfTaskStatusCheck) && (publicUser)) {
    for (var index = 0; index < documentModelArray.size(); index++) {
        //Exclude Fire CAD Ordinance documents
        if (documentModelArray.get(index).getDocCategory() == "Abatement Evidence") {
            // Update workflow task for document to be reviewed
            var comment = "Updated by DUA event, responsible party provided evidence of corrections";

            updateTask("Issue Citation", "Violation Corrected", comment, comment);
           
        }
    }
}