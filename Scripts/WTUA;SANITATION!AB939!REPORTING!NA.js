//WTUA;Sanitation!AB939!Reporting!NA
//Updated:
//	05/11/2018, ghess: updated per functional test spreadsheet, tab 05_01_2018 #6
//	11/13/2018, ghess: updated per SharePoint Issue #32, check other reports for fees due

/* 	id-61: Scr: Update Parent Hauler Revenue - Reporting
	lwacht
*/
try{
	/*
	if("Payment Received".equals(wfStatus) && "Revenue Review".equals(wfTask)){
		var arrParent = getParents("Sanitation/AB939/Permit/NA");
		if(arrParent){
			for(par in arrParent){
				thisPar = arrParent[par];
				var currCap = capId;
				capId = thisPar;
				updateTask("Permit Status", "Current", "Updated via ID-61", "");
				capId = currCap;
			}
		}
	}*/
	//SharePoint Issue #32, Tab 05_01_2018 issue #6
	if("Payment Received".equals(wfStatus) && "Revenue Review".equals(wfTask)){
		var arrParent = getParents("Sanitation/AB939/Permit/NA");
		if(arrParent){
			for(par in arrParent){
				thisPar = arrParent[par];
				//var currCap = capId;
				//capId = thisPar;
				
				//get all (but current) children report records and check if fees due
				var totChildren = getChildren("Sanitation/AB939/Reporting/NA",thisPar); 
				if (totChildren === null || totChildren.length === 0)
					{logDebug( "** ERROR: getChildren function found no children"); break}
				
				var feesDueFound = false;
				for (x in totChildren)
				{
					childCap = aa.cap.getCap(totChildren[x]).getOutput();
					var childCapStatus = childCap.getCapStatus();
					//aa.print("childCapStatus = " + childCapStatus);
					
					//Check for any EST records, don't count
					if ((totChildren[x].getCustomID().indexOf("TMP")<0) && (totChildren[x].getCustomID() != capId.getCustomID()) && (childCapStatus == "Fees Due" || childCapStatus == "Fees Past Due"))
					{feesDueFound = true;}
				}
				//aa.print("feesDueFound = " + feesDueFound);
				
				if (!feesDueFound) {
					updateTask("Permit Status", "Current", "Updated via ID-61", "","",thisPar);
					//aa.print("updateTask(Permit Status, Current)!");
				}
			}
		}
	}
	
	//Per functional test spreadsheet, tab 05_01_2018 #6
	if(("Fees Assessed".equals(wfStatus) || "Late Fees Assessed".equals(wfStatus)) && "Revenue Review".equals(wfTask)){
		var arrParent = getParents("Sanitation/AB939/Permit/NA");
		if(arrParent){
			for(par in arrParent){
				thisPar = arrParent[par];
				var currCap = capId;
				capId = thisPar;
				updateTask("Permit Status", "Fees Past Due", "Updated via ID-61", "");
				capId = currCap;
			}
		}
	}

}catch(err){
    logDebug("A JavaScript Error occurred: WTUA:Sanitation/AB939/Reporting/NA: ID-61: " + err.message);
	logDebug(err.stack);
}