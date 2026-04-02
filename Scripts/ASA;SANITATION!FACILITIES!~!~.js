if(!publicUser){
	var capTypeArray = cap.getCapType().toString().split("/");
	if (capTypeArray[2] == "Reporting" || capTypeArray[2] == "Application"){
		facilityCAPID = getParent();
		//logDebug("Facility Id = " + facilityCAPID);
		if(facilityCAPID != null){
			sanFacilityAppRenewCopyFromParent(facilityCAPID, capId)
		}
	}
	include("UPDATE_ALT_ID_FROM_PARENT");
}