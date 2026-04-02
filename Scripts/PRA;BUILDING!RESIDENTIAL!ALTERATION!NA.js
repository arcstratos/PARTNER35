try{


if(balanceDue<=0 && isTaskStatus("Plans Coordination","Balance Due")){
    updateTask("Plans Coordination","Paid in Full","Fees paid in full and task auto updated","Fees Paid in Full");
    logDebug("Updated Task to Fees Paid in Full");
    }


}

catch(err){
	logDebug("An error has occurred in PRA:Building/Residential/Alteration/NA: " + err.message);
	logDebug(err.stack);
}