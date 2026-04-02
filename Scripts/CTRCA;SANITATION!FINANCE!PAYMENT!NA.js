//CTRCA:SANITATION/Finance/Payment/NA
try{

		//find application parent
		var applicationId = getProjectParent("Sanitation/AB939/Application/NA");
		var getCapResult = aa.cap.getCapID(applicationId);
		if (getCapResult.getSuccess())
		{
			var appCapId = getCapResult.getOutput();
			//appCapId = aa.cap.getCapID(applicationId).getOutput();
			
			//create Payment AltID based on Application ID
			var newAltId = updateChildAltID(appCapId,capId,"Sanitation/Finance/Payment/NA","-PP");
		}
		else
		{ logDebug( "**ERROR: getting Application cap id (" + appCapId + "): " + getCapResult.getErrorMessage());
				return false;
		}
		
}catch(err){
    logDebug("A JavaScript Error occurred: CTRCA:Sanitation/Finance/Payment/NA: " + err.message);
 logDebug(err.stack);
}