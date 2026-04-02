//WTUA;Sanitation!AB939!Enforcement!NA
/* 	id-68: Scr: Update 939 Revoked 
	lwacht
If
	1. Update the task "AB939 Status" to a status of "Revocation" on the "Sanitation/AB939/Application/Permit" parent record
	2. Update the "Monitoring" with a status of "Permit Revoked" on the sibling "Sanitation/AB939/Permit/NA" record
Update
	04/19/18, ghess: added update to Renewal Permit off application record
	11/05/18, ghess: fixed renewal update, removed "Review" state
*/
try{
	if(wfTask == "Compliance Phase" && wfStatus=="Permit Revoked"){
		var currId = capId; //save to reassign afterwards
		var arrPar = getParents("Sanitation/AB939/Application/NA");
		if(arrPar){
			for(x in arrPar){
				var thisPar = arrPar[x];
				capId = thisPar;
				updateTask("AB939 Status", "Revocation", "Updated per script ID-68", "");
				
				//Update Permit Workflow
				//var result = aa.cap.getProjectByMasterID(capId, "Renewal", "Review");
				var result = aa.cap.getProjectByMasterID(capId, "Renewal", "");
				if(result.getSuccess())
				{
					//get latest permit renewal record
					projectScriptModels = result.getOutput();
					projectScriptModel = projectScriptModels[projectScriptModels.length-1];
					renCapId = projectScriptModel.getCapID();
					//aa.print("Renewal Permit ID = " + renCapId) ;
					//get cap model from renewal cap Id
					var result = aa.cap.getCap(renCapId);
					if (result.getSuccess()) {
						//aa.print("Sucess");
						var newCap = result.getOutput();
						capId = newCap.getCapModel().getCapID();
						//aa.print("New cap = " + capId);
					}
					
					// if workflow task Permit Status is active, update with status of "Permit Revoked"
					//aa.print("permit alt id = " + capId.getCustomID());
					var taskActive = isTaskActive("Permit Status");
					//aa.print("taskActive = " + taskActive);
					if (taskActive) {
						//aa.print("Enforcement Record = " + currId.getCustomID() );
						closeTask("Permit Status", "Permit Revoked", "Set by Enforcement record " + currId.getCustomID(), "");
						updateAppStatus("Permit Revoked","Updated per script ID-68",capId);
					}
				}
				
				capId = currId;
			}
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Enforcement/NA: ID-68: " + err.message);
	logDebug(err.stack);
}

/* 	id-69: SScript: Update 939 Suspended 
	lwacht
If
	1. The task "Compliance Phase" is set to a status of "Permit Suspended"
Then 
	1. Update the task "AB939 Status" to a status of "Suspension" on the "Sanitation/AB939/Application/NA" parent record
	2. Update the "Permit Status" with a status of "Permit Suspended" on the sibling "Sanitation/AB939/Permit/NA" record
update 4/23/18 with same code as above.
	*/
try{
//	if(wfTask == "Compliance Phase" && wfStatus=="Permit Suspended"){
//		var arrPar = getParents("Sanitation/AB939/Application/NA");
//		if(arrPar){
//			for(x in arrPar){
//				var thisPar = arrPar[x];
//				var currId = capId;
//				capId = thisPar;
//				updateTask("AB939 Status", "Suspension", "Updated per script ID-68", "");
//				capId = currId;
//				var arrKids = getChildren("Sanitation/AB939/Permit/NA", thisPar) ;
//				if(arrKids){
//					for(y in arrKids){
//						thisKid = arrKids[y];
//						updateAppStatus("Permit Suspended","Updated per script ID-68",thisKid);
//					}
//				}
//			}
//		}
//	}
	if(wfTask == "Compliance Phase" && wfStatus=="Permit Suspended"){
		var currId = capId; //save to reassign afterwards
		var arrPar = getParents("Sanitation/AB939/Application/NA");
		if(arrPar){
			for(x in arrPar){
				var thisPar = arrPar[x];
				capId = thisPar;
				updateTask("AB939 Status", "Suspension", "Updated per script ID-69", "");
				
				//Update Permit Workflow
				//var result = aa.cap.getProjectByMasterID(capId, "Renewal", "Review");
				var result = aa.cap.getProjectByMasterID(capId, "Renewal", "");
				if(result.getSuccess())
				{
					//get latest permit renewal record
					projectScriptModels = result.getOutput();
					projectScriptModel = projectScriptModels[projectScriptModels.length-1];
					renCapId = projectScriptModel.getCapID();
					//aa.print("Renewal Permit ID = " + renCapId) ;
					//get cap model from renewal cap Id
					var result = aa.cap.getCap(renCapId);
					if (result.getSuccess()) {
						//aa.print("Sucess");
						var newCap = result.getOutput();
						capId = newCap.getCapModel().getCapID();
						//aa.print("New cap = " + capId);
					}
					
					// if workflow task Permit Status is active, update with status of "Permit Suspended"
					//aa.print("permit alt id = " + capId.getCustomID());
					var taskActive = isTaskActive("Permit Status");
					//aa.print("taskActive = " + taskActive);
					if (taskActive) {
						//aa.print("Enforcement Record = " + currId.getCustomID() );
						closeTask("Permit Status", "Permit Suspended", "Set by Enforcement record " + currId.getCustomID(), "");
						updateAppStatus("Permit Suspended","Updated per script ID-69",capId);
					}
				}
				
				capId = currId;
			}
		}
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation/AB939/Enforcement/NA: ID-69: " + err.message);
	logDebug(err.stack);
}