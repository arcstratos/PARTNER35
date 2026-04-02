//CTRCA;SANITATION!AB939!APPLICATION!NA
try{
	removeNewHaulerLP();
	
	// set custom fields
	editAppSpecific("Affidavit","CHECKED");
	
	//populate contact address for Hauler List report
	var updateSuccess = updateContactAddressFromAddressType(capId,"Hauler","Office");

}catch(err){
    logDebug("A JavaScript Error occurred:  CTRCA:Sanitation/AB939/Application/NA: " + err.message);
    logDebug(err.stack);
}
