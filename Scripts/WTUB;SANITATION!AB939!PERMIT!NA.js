/*
id-45
If(Rules) 
	1. The task "Monitoring" "Merged Hauler Information" is set to a status of "Merged"?
	2. The contact "Merged With Hauler" does not exist
Then(Action) 
	1. Cancel the submission
	2. Display the message "A 'Merged With Hauler' must be added before this status can be selected."
 */
 try{
	 //logDebug("ID-45");
	 if(wfTask=="Permit Status" && wfStatus=="Merged"){
		 var contExists = getContactByType("Merged With Hauler", capId);
		if(!contExists){
			cancel = true;
			showMessage=true;
			comment("A 'Merged With Hauler' must be added before this status can be selected.");
		}
	 }
 }catch(err){
    logDebug("A JavaScript Error occurred:  WTUB:Sanitation/AB939/Permit/NA: ID-45" + err.message);
	logDebug(err.stack);
}