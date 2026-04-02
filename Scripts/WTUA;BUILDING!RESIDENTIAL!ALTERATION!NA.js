try {
//showDebug = true;
    if (wfTask.equals("Plans Coordination") && wfStatus.equals("Revisions Required"))    {
        updateTask("Plans Distribution", "Revisions Required","","");
    }
}

catch (err) {
	logDebug("A JavaScript Error occured: " + err.message + " In Line " + err.lineNumber);
	}