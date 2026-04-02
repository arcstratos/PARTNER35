try{


if(balanceDue<=0 && isTaskActive("Renewal Intake")){
    closeTask("Renewal Intake","Fees Paid","Fees paid have been paid and task auto updated","Renewal Fees Paid");
    logDebug("Updated Task to Fees Paid");
    }


}

catch(err){
	logDebug("An error has occurred in PRA:Licenses/Liquor/*/Renewal: " + err.message);
	logDebug(err.stack);
}