//WTUA:Sanitation/AB939/Application/NA
// 11/19/2018, ghess - adding in new Calculation for altYear
// 11/27/2019, ghess - new Calculation for tmp altYear to match CTRCA:Sanitation/AB939/Permit/NA

/*
id-60: lwacht 
If
	1. Task "Application Package" is set to a status of "Complete" 
Then
	1. Sum the column "Tons" in the custom list "Table Hauler Tonnage"  and place the value in the custom field "Total Tonnage"?
 */
/************ Hauler Tonnage table moved. commented out 3/5/18, ghess
try{
	if("Application Package".equals(wfTask) && "Complete".equals(wfStatus)){
		var ttlTons = 0;
		if(typeof(HAULERTONNAGE)=="object" && HAULERTONNAGE.length>0){
			for(row in HAULERTONNAGE){
				if(!isNaN(HAULERTONNAGE[row]["Tons"])){
					ttlTons+=parseInt(HAULERTONNAGE[row]["Tons"]);
				}
			}
		}
		if(ttlTons>0){
			logDebug("Total tons is " + ttlTons);
			editAppSpecific("Total Tonnage",ttlTons);
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Application/NA: ID-60: " + err.message);
	logDebug(err.stack);
}
***************/
/*
id-51: Scr: Close Parent Permit Not Required 
lwacht
*/
try{
	if("Review Hauler".equals(wfTask) && "Permit Not Required".equals(wfStatus)){
		closeTask("Closed", "Closed - Permit Not Required", "Permit not required.", "Updated via script ID-51");
		updateAppStatus("Closed - Permit Not Required", "Permit Not Required");
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Application/NA: ID-51: " + err.message);
	logDebug(err.stack);
}


try{
	if("Closed".equals(wfTask) && "Closed".equals(wfStatus)){
		licEditExpInfo("Closed", null);
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Application/NA:  " + err.message);
	logDebug(err.stack);
}

try{
	if("Permit Issuance".equals(wfTask) && "Issued".equals(wfStatus)){
		updateTask("AB939 Status", "Active", "Updated by script", "");
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Application/NA:  " + err.message);
	logDebug(err.stack);
}

// additional request 9/18/2017, ghess, updated 1/5/2018
// moved to WTUA:/Sanitation/*/* - ghess, 4/23/18
//try{
//	if("Referred to Enforcement".equals(wfStatus) && ("Review Hauler".equals(wfTask) || "Revenue Review".equals(wfTask))){
//		var newEnfChild = createChild("Sanitation","AB939","Enforcement","NA", "Created from AB939 Application workflow task "+wfTask);
//		copyContacts(capId,newEnfChild);
//		updateChildAltID(capId,newEnfChild,"Sanitation/AB939/Enforcement/NA","-E");
//	}
//}catch(err){
//   logDebug("A JavaScript Error occurred: WTUA:Sanitation/AB939/Permit/NA: Create junior enforcement record: " + err.message);
// logDebug(err.stack);
//}

/*
id-75: Permit Year Record ID Mask 
lwacht
*/
//Temporarily Commenting Out Script Script For Training.
//Ghess uncommented out 1/5/2018

try{
	if("Permit Issuance".equals(wfTask) && "Issued".equals(wfStatus)){
		licEditExpInfo("About to Expire", null);
		createResult = aa.cap.createRenewalRecord(capId);
		if (!createResult.getSuccess() || !createResult.getOutput()) {
			logDebug("Could not create renewal record.   This could be due to EMSE errors on record creation : " + createResult.getErrorMessage());
		} else {
			renewalCapId = createResult.getOutput();
			renewalCap = aa.cap.getCap(renewalCapId).getOutput();
			if (renewalCap.isCompleteCap()) {
				logDebug("Renewal Record already exists : " + renewalCapId.getCustomID());
			} else {
				logDebug("created Renewal Record " + renewalCapId.getCustomID());

				/*********************************************
				//Calculate altYear for renewal extension - modified 11/19/18
				//var altYear = "" + sysDate.getYear().toString().substring(2,4);
				//if((sysDate.getMonth()==3 && sysDate.getDayOfMonth()>20) || sysDate.getMonth()>3){
				//	altYear++;
				//}
				var altYear = "" + sysDate.getYear().toString().substring(2,4);
				if((sysDate.getMonth()==3 && sysDate.getDayOfMonth()>20) || sysDate.getMonth()>3){

					//check for new hauler, they wont have previous year - ghess: added 4/6/2018
					var parentAltId = capId.getCustomID(); //////////////////////////////////////////////////
					var prevPermitAltId = parentAltId + "-REN" + altYear;
					
					var getCapResult = aa.cap.getCapID(prevPermitAltId);
					if (getCapResult.getSuccess()){
						altYear++;
					} else {
						//aa.print("No previous permit");
					}
				}
				**********************************************/

				//Calculate altYear for renewal extension - modified 11/27/19
				var altYear = "" + sysDate.getYear().toString().substring(2,4);
				var currMonth = sysDate.getMonth();
				var currDayOfMonth = sysDate.getDayOfMonth();

				/************************************
				// For Testing purposes
				var altYear = "20";
				var currMonth = "6";
				var currDayOfMonth = "2";
				************************************/

				//logDebug("currMonth = " + currMonth);
				//logDebug("currDayOfMonth = " + currDayOfMonth);
				//logDebug("altYear = " + altYear);
				
				if(currMonth>6){
					altYear++;
				}

				var newAltId = capIDString + "-REN" + altYear + "-tmp";
				logDebug("New Alt Id = " + newAltId);
				if (renewalCapId.getCustomID() != newAltId) {
					var updResult = aa.cap.updateCapAltID(renewalCapId, newAltId);
					if(updResult.getSuccess()){
						logDebug("Alt ID updated to " + newAltId);
					}else{
						logDebug("Error updating AltID: " +updResult.getErrorMessage());
					}
					
				}
				copyAppSpecific(renewalCapId);
				
				aa.cap.updateAccessByACA(renewalCapId,"N");
				//id-77
				// 3/5/18, ghess: Reporting Frequency no longer used
				//if(AInfo["Franchise Service Provider"]=="CHECKED"){
				//	editAppSpecific("Reporting Frequency", "Monthly", renewalCapId);
				//}else{
				//	editAppSpecific("Reporting Frequency", "Quarterly", renewalCapId);
				//}
			}
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Application/NA: ID-75: " + err.message);
 logDebug(err.stack);
}

