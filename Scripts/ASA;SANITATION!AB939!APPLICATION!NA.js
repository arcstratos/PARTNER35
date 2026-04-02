//ASA;Sanitation!AB939!Application!NA
//created 06/05/2018, ghess

try{
	if(!publicUser){
		//update contact address for Hauler List report
		var updateSuccess = updateContactAddressFromAddressType(capId,"Hauler","Office");
	}
	
}catch(err){
    logDebug("A JavaScript Error occurred:  ASA:Sanitation/AB939/Application/NA: ID-78: " + err.message);
	logDebug(err.stack);
}