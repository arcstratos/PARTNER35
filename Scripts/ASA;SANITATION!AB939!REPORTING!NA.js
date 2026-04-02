//ASA:Sanitation/AB939/Reporting/NA
/*
id-78: AB939 Reporting Record ID Mask 
lwacht
02/28/2018, ghess: removing check for Monthly, this record type is alway quarterly
03/02/2018, ghess: added numeric extension if mutliple quarters
03/08/2018, ghess: modified alt id generation for quarters
11/18/2019, ghess: added check for parent id in custom field (created for ACA)
*/
try{
	// get stored parent id if exists
	var parentAltID = getAppSpecific("Parent Id")
	logDebug("parentAltID: " + parentAltID);
	if(parentAltID != null)
	{
		var parentCapId = aa.cap.getCapID(parentAltID).getOutput();
		addParent(parentCapId);
	}

	if(!publicUser){
		var parentCapId = getParent(); //assuming one permit parent
		if(parentCapId){ //if cloned or renewed
			//rptFreq = ""+getAppSpecific("Reporting Frequency", parentCapId);
			//logDebug("rptFreq: " + rptFreq);
			//if(rptFreq){
				var altYear = "" + sysDate.getYear().toString().substring(2,4);
				var altMonth = sysDate.getMonth();
				var altQuarter = "Q";
				//if(altMonth>6){ // 3/8/2018, ghess: modified per Ken & Ben
				///	altYear++;
				///}
				//should be previous quarter from current
				if(altMonth<4){
					altYear--;
				}
				//var parAltId =  parentCapId.getCustomID();
				//var altLen = parAltId.length() - 6;
				//var newAltId = parAltId.substring(0,altLen);
				var newAltId =  parentCapId.getCustomID(); // modified to full permit id per discussion 3/1/2018
				if(matches(altMonth,7,8,9)) altQuarter+="2";
				if(matches(altMonth,10,11,12)) altQuarter+="3";
				if(matches(altMonth,1,2,3)) altQuarter+="4";
				if(matches(altMonth,4,5,6)) altQuarter+="1";
				newAltId += "-" + altYear + altQuarter;
				
				//Search for duplicates alt ids. Add 2 digit extension if found
				var allRptChildren = getChildren("Sanitation/AB939/Reporting/NA",parentCapId); 
				//aa.print("Comparing newAltId: " + newAltId);
				var altIdIncrement = 0;
				
				//count any matching alt id's minus extensions
				for (x in allRptChildren)
				{
					childReportId = allRptChildren[x].getCustomID();
					//aa.print("childReportId = " + childReportId);
					//aa.print("stripped Id   = " + childReportId.substr(0,21));
					if (newAltId == childReportId.substr(0,21)){
						altIdIncrement += 1;
					}
				}
				//if found, add next extension count
				if (altIdIncrement>0) {
					//aa.print("altIdIncrement = " + altIdIncrement);
					extn = "0" + altIdIncrement;
					extn = extn.substr(extn.length - 2); //substr(id.length - 1); 
					newAltId = newAltId + "-" + extn;
				}
				//aa.print("newAltId = " + newAltId);
				
				// Update record alt id
				var updResult = aa.cap.updateCapAltID(capId, newAltId);
				if(updResult.getSuccess()){
					logDebug("Alt ID updated to " + newAltId);
				}else{
					logDebug("Error updating AltID: " +updResult.getErrorMessage());
				}
			//}else{
			//	logDebug("Application does not have a related permit--reporting frequency cannot be determined.");
			//}
		}else{
			logDebug("No parent record found. Alt ID not updated.");
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  ASA:Sanitation/AB939/Reporting/NA: ID-78: " + err.message);
	logDebug(err.stack);
}