//ASA:Sanitation/Finance/Audit/NA
try{
	//don't know why, but parentCapId is getting set to null after INCLUDES_ACCELA_GLOBALS intializing. Repeating original code.
	var parentCapString = "" + aa.env.getValue("ParentCapID");
	if (parentCapString.length > 0) { parentArray = parentCapString.split("-"); parentCapId = aa.cap.getCapID(parentArray[0], parentArray[1], parentArray[2]).getOutput(); }
	if (!parentCapId) { parentCapId = getParent(); }
	if (!parentCapId) { parentCapId = getParentLicenseCapID(capId); }

	// check for related app parent
	//aa.print("The parentCapId = " + parentCapId);
	
	var appCapId = "";
	if(parentCapId != null){ //if cloned
		// redoing based on updated requirements from Shu & Ben 3/2/2018
		// get parent alt id
		var parentAltId = parentCapId.getCustomID();

		//rename alt id
		updateAuditRecId(parentAltId, capId);
	}
	
}catch(err){
    logDebug("A JavaScript Error occurred: ASA:Sanitation/Finance/Audit/NA: " + err.message);
	logDebug(err.stack);
}
