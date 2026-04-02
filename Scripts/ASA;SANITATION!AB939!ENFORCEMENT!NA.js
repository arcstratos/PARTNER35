//ASA:Sanitation/AB939/Enforcement/NA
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
		//aa.print("creating new alt id...");
		appCapId = parentCapId;
		//create Payment AltID based on Application ID
		var newAltId = updateChildAltID(appCapId,capId,"Sanitation/AB939/Enforcement/NA","-E");
		//aa.print("created new alt id: " + newAltId);
	}

}catch(err){
    logDebug("A JavaScript Error occurred: ASA:Sanitation/AB939/Enforcement/NA: " + err.message);
	logDebug(err.stack);
}