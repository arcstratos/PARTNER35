//CEA;Sanitation!AB939!Application!NA
try{
	//update contact address for Hauler List report
	var updateSuccess = updateContactAddressFromAddressType(capId,"Hauler","Office");

}catch(err){
    logDebug("A JavaScript Error occurred:  ASIUA:Sanitation/AB939/Application/NA: " + err.message);
    logDebug(err.stack);
}
