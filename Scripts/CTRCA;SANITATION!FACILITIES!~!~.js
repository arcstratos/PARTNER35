//CTRCA:SANITATION/FACILITIES/*/*
if(publicUser){
   var capTypeArray = cap.getCapType().toString().split("/");
   if (capTypeArray[2] == "Reporting" || capTypeArray[2] == "Application"){
	var facilityAltID = getAppSpecific("Parent Id")
	if(facilityAltID != null){
		var facilityCAPID = aa.cap.getCapID(facilityAltID).getOutput();
		addParent(facilityCAPID);
		}
	include("LASAN_ACATMPREC_UPDATE_B1_CREATED_BY");
   }
   include("UPDATE_ALT_ID_FROM_PARENT");
}
