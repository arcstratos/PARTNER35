//ASA;Sanitation!AB939!Permit!NA
// updated 05/07/2018, ghess - added checks for parentCapId
// updated 05/09/2018, ghess - added parent Expiration status update
// 05/09/2018, added debug capComment statements, commented out
// 11/19/2018, added new altYear code for permit altId
// 11/04/2019 - modifying and testing
// 11/18/2019 - Simplified code based on Shu's review. Deleted old code.

// set for ASB check if hit return in AA - added 2/9/18
editAppSpecific("Renewal Flag", "CHECKED");

/*
id-75: Permit Year Record ID Mask 
lwacht
*/
try{
	if(parentCapId){ //if cloned or renewed
		var result = aa.cap.updateRenewalCapStatus(parentCapId, capId);
		aa.cap.updateAccessByACA(capId, "Y");
	
		/******************************************************************
		// calculate year altId extension
		//var altYear = "" + sysDate.getYear().toString().substring(2,4);
		//if((sysDate.getMonth()==3 && sysDate.getDayOfMonth()>20) || sysDate.getMonth()>3){
		//	altYear++;
		//}
		//var parentCapId = getParentCapID4Renewal(); //added following 11/19/2018
		var parentCapString = parentCapId;
		
		var parentArray = parentCapString.split("-"); 
		parentCapId = aa.cap.getCapID(parentArray[0], parentArray[1], parentArray[2]).getOutput();
		
		var parentAltId = parentCapId.getCustomID();
	
		//var altYear = "" + sysDate.getYear().toString().substring(2,4);
		var todayDate = new Date(2019,5,1); //(Year, month index zero based, day) //------------ Testing
		var altYear = "" + todayDate.getFullYear().toString().substring(2,4);
		aa.print("parentCapId = " + parentCapId);
		aa.print("parentAltId = " + parentAltId);
		aa.print("todayDate = " + todayDate);
		aa.print("getYear = " + todayDate.getFullYear());
		aa.print("altYear = " + altYear);
		aa.print("todayDate.getMonth = " + todayDate.getMonth());


		//if((sysDate.getMonth()==3 && sysDate.getDayOfMonth()>20) || sysDate.getMonth()>3){
		if((todayDate.getMonth()==3 && todayDate.getDayOfMonth()>20) || todayDate.getMonth()>3){

			//check for new hauler, they wont have previous year - ghess: added 4/6/2018
			var prevPermitAltId = parentAltId + "-REN" + altYear;
			var getCapResult = aa.cap.getCapID(prevPermitAltId);
			if (getCapResult.getSuccess()){
				altYear++;
			} else {
				aa.print("No previous permit");
			}
			createCapComment("ASA: Testing for record " +  prevPermitAltId + ": " + getCapResult.getSuccess());
		}

		var newAltId = parentAltId + "-REN" + altYear;
		//var updResult = aa.cap.updateCapAltID( childId, newAltId); //childId ????????
		var updResult = aa.cap.updateCapAltID(capId, newAltId); //11/19/2018
		if(updResult.getSuccess()){
			logDebug("Alt ID updated to " + newAltId);
		}else{
			logDebug("Error updating AltID: " +updResult.getErrorMessage());
		}
		******************************************************************************/
		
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
		
		//if((currMonth==3 && currDayOfMonth>20) || currMonth>3){
		if(currMonth>6){
			altYear++;
		}

		var newAltId = parentAltId + "-REN" + altYear;

		updResult = aa.cap.updateCapAltID(capId, newAltId);

		if(!updResult.getSuccess()){
			logDebug("Error updating alt id " + newAltId);
		} else {
			logDebug("Alt ID updated to " + newAltId);
		
			// update expiration dates
			var expDate = "06/30/20" + altYear;
			  //a special try/catch in case the record doesn't have an expiration code
			try{
			   licEditExpInfo("Pending",expDate);
			}catch(err){
			   logDebug("Skipping. Permit does not have an expiration code");
			}

			//update parent statuses
			var currId = capId;
			capId = parentCapId;
			//aa.print("Updating expiration for parent cap: " + capId.getCustomID()) ;
			try{
			   licEditExpInfo("Pending",expDate);
			}catch(err){
			   logDebug("Skipping. Application does not have an expiration code");
			}
			//updateAppStatus("Pending","Updated per script ID-75",capId);
			capId = currId;
		}

		copyContacts(parentCapId, capId);
		editAppName(capName);
		var currCap = capId;
		capId = parentCapId;
		copyAppSpecific(currCap);
		//licEditExpInfo("Pending", null); //05/09/2018
		capId = currCap;
		var result = aa.cap.updateRenewalCapStatus(parentCapId, capId);
		
		//createCapComment("ASA:Sanitation/AB939/Permit/NA: ID-75",capId); // ------------ debug ----------------
		
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  ASA:Sanitation/AB939/Permit/NA: ID-75: " + err.message);
	logDebug(err.stack);
}

/*
	renewal
*/
try{
    var s_id1 = aa.env.getValue("PermitId1");
    var s_id2 = aa.env.getValue("PermitId2");
    var s_id3 = aa.env.getValue("PermitId3");

    var result = aa.cap.getCapIDModel(s_id1, s_id2, s_id3);
    if(result.getSuccess()){
		var partialCapId =  result.getOutput();
	}else {
      logDebug("ERROR: Failed to get capId: " + result.getErrorMessage());
      var partialCapId = null;
    }
	
	if (parentCapId == null || parentCapId == false || parentCapId == "") parentCapId = aa.env.getValue("ParentCapID");
	if (parentCapId == null || parentCapId == false || parentCapId == "") parentCapId = getParentLicenseCapID(capId);

	//1. Check to see if license is ready for renew
	if (isRenewProcess(parentCapId, partialCapId)){
		logDebug("CAPID(" + parentCapId + ") is ready for renew. PartialCap (" + partialCapId + ")");
		//2. Associate partial cap with parent CAP.
		var result = aa.cap.createRenewalCap(parentCapId, partialCapId, true);
		if (result.getSuccess()){
			aa.cap.updateAccessByACA(partialCapId, "Y");
			var capPeoples = getPeople(parentCapId);
			//2. Get people with target CAPID.
			var targetPeople = getPeople(partialCapId);
			//3. Check to see which people is matched in both source and target.
			for (loopk in capPeoples)		{
				sourcePeopleModel = capPeoples[loopk];
				//3.1 Set target CAPID to source people.
				sourcePeopleModel.getCapContactModel().setCapID(partialCapId);
				targetPeopleModel = null;
				//3.2 Check to see if sourcePeople exist.
				if (targetPeople != null && targetPeople.length > 0){
					for (loop2 in targetPeople){
						if (isMatchPeople(sourcePeopleModel, targetPeople[loop2])){
							targetPeopleModel = targetPeople[loop2];
							break;
						}
					}
				}
				//3.3 It is a matched people model.
				if (targetPeopleModel != null){
					//3.3.1 Copy information from source to target.
					aa.people.copyCapContactModel(sourcePeopleModel.getCapContactModel(), targetPeopleModel.getCapContactModel());
					//3.3.2 Edit People with source People information. 
					aa.people.editCapContactWithAttribute(targetPeopleModel.getCapContactModel());
				//3.4 It is new People model.
				}else{
					//3.4.1 Create new people.
					aa.people.createCapContactWithAttribute(sourcePeopleModel.getCapContactModel());
				}
			}
			//id-77
			var AInfo=[];
			loadAppSpecific(AInfo, parentCapId);
			// 3/5/18, ghess: Reporting Frequency no longer used
			//if(AInfo["Franchise Service Provider"]=="CHECKED"){
			//	editAppSpecific("Reporting Frequency", "Monthly", partialCapId);
			//}else{
			//	editAppSpecific("Reporting Frequency", "Quarterly", partialCapId);
			//}
			
			editAppSpecific("Effective Date of Business", AInfo["Effective Date of Business"], partialCapId);
			editAppSpecific("Business Type", AInfo["Business Type"], partialCapId);
			editAppSpecific("Date of Incorporation", AInfo["Date of Incorporation"], partialCapId);
			editAppSpecific("City of Los Angeles Business Tax Registration", AInfo["City of Los Angeles Business Tax Registration"], partialCapId);
			var parCap = aa.cap.getCap(parentCapId).getOutput();
			parCapName = parCap.getSpecialText();
			editAppName(parCapName,partialCapId);

			//createCapComment("ASA:Sanitation/AB939/Permit/NA: ID-77",partialCapId); // ------------ debug ----------------
		}else{
			logDebug("ERROR: Associate partial cap with parent CAP. " + result.getErrorMessage());
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  ASA:Sanitation/AB939/Permit/NA: ID-77: " + err.message);
	logDebug(err.stack);
	aa.sendMail(sysFromEmail, debugEmailAddress, "", "error ASA:Sanitation/AB939/Permit/NA: ID-77 (partialCapId = " + partialCapId + ", parentCapId = " + parentCapId + ") " , err);
}