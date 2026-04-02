//WTUA:Sanitation/AB939/Permit/NA
/*  id-54: Scr: Update Parent Renewed 
 lwacht
Updated:
	04/20/2018, ghess: changed record and expiration status assignment from Complet to Active per functional testing #6
	05/04/2018, ghess: changed means of creating application experation date per functional testing Sheet1 #8
	05/07/2018, ghess: during testing found that the new tmp record doesn't have an expiration code, comment out line to update.
	11/02/2018, ghess: added expiration fields update to permit.
	06/03/2019, ghess: Script 134 - added copyAppSpecific() and updateContactsByType()
*/
try{
	if("Issued".equals(wfStatus) && "Renewal Issuance".equals(wfTask)){
		var parCapId = getParentCapID4Renewal();

		//var thisYear = sysDate.getYear()+1;
		//var expDate = "06/30/" + parseInt(thisYear);
		//create expiration date based on permit AltID PER-18-235-REN18 
		var thisYear = "" + sysDate.getYear();
		var expYear = thisYear.substr(0,2) + capId.getCustomID().substr(14,2);
		var expDate = "06/30/" + expYear;
		//aa.print("expDate = " + expDate);

		updateAppStatus("Active","Updated by script ID-54",parCapId);
		//update expiration on permit
		try{
			licEditExpInfo("Active", expDate);
		}catch(err){
			logDebug("Skipping. Permit record does not have an expiration code");
		}
		//update expiration on application
		try{
			var currCap = capId;
			capId = parCapId;
			licEditExpInfo("Active", expDate);
			capId = currCap;
		}catch(err){
			logDebug("Skipping. Application record does not have an expiration code");
		}
		//renewalCapProject = getRenewalCapByParentCapIDForReview(parentCapId);
		result = aa.cap.getProjectByMasterID(parCapId, "Renewal", "Incomplete");
		if (result.getSuccess()) {
			partialProjects = result.getOutput();
			if (partialProjects != null && partialProjects.length > 0){
				projectScriptModel = partialProjects[0];
				projectScriptModel.setStatus("Active"); // changed from Complete to Active
				aa.cap.updateProject(projectScriptModel);
				logDebug("Renewal updated to Active");
			}else{
				logDebug("No renewal records found");
			}
		}
		//Set Renewal Status to Complete - changed to Active 
		//licEditExpInfo("Active",null); - does not have an expiration code
		
		//Script #134
		loadAppSpecific(AInfo);
		var ingoreASI=["Decal Number Start","Renewal Flag"];
		copyAppSpecific(parentCapId,ingoreASI);
		
		updateContactsByType(capId, parCapId);
		//End Script #134
			
	}
}catch(err){
    logDebug("A JavaScript Error occurred: WTUA:Sanitation/AB939/Permit/NA: ID-54: " + err.message);
 logDebug(err.stack);
}
/*  id-65: Scr: Enforcement Resolved 
 lwacht
*/
try{
	if("Enforcement Resolved".equals(wfStatus) && "Renewal Review".equals(wfTask)){
		var thisYear = sysDate.getYear()+1;
		var expDate = "06/30/" + parseInt(thisYear);
		var arrParent = getParents("Sanitation/AB939/Application/NA");
		if(arrParent){
			for(par in arrParent){
				thisPar = arrParent[par];
				var asnUserID = getTaskAssignedUser("AB939 Status", false, thisPar);
				var asgUser = aa.person.getUser(asnUserID).getOutput(); 
				asgUserEmail  = asgUser.getEmail();
				logDebug("asgUserEmail: " + asgUserEmail);
				if (asgUserEmail) {
					var params = aa.util.newHashtable();
					getACARecordParam4Notification(params,acaUrl);
					addParameter(params, "$$licenseType$$", cap.getCapType().getAlias());
					addParameter(params,"$$altID$$",capIDString);
					sendNotification(sysFromEmail,asgUserEmail,"","AB939 ENFORCEMENT RESOLVED",params,null);                    
				}
			}
		} 
	}
}catch(err){
    logDebug("A JavaScript Error occurred: WTUA:Sanitation/AB939/Permit/NA: ID-65: " + err.message);
 logDebug(err.stack);
}
