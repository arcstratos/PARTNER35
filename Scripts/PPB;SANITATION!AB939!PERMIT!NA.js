try {
   
  showMessage=true;
  showDebug=true;
  comment("Starting Script");

 }catch(err){
    logDebug("A JavaScript Error occurred:  PPB:Sanitation/AB939/Permit/NA: " + err.message);
	logDebug(err.stack);
}