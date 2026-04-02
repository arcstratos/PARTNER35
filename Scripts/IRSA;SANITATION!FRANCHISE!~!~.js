//IRSA:SANITATION/FRANCHISE/*/*

// Script 135
if(appMatch("Sanitation/Franchise/Management/NA") || appMatch("Sanitation/Franchise/Customer/Service Address") || appMatch("Sanitation/Franchise/SR Investigation/NA") || appMatch("Sanitation/Franchise/Customer/Canvassing") || appMatch("Sanitation/Franchise/Contract/NA") || appMatch("Sanitation/Franchise/Changes/NA") || appMatch("Sanitation/Franchise/Customer/Accounts") || appMatch("Sanitation/Franchise/Enforcement/NA")){
	if(inspType != "Routine" && inspResult != "Senior Follow up"){
		// get user id by first, middle, last name
		var userContactId = "";
		var inspResultObj = aa.inspection.getInspection(capId, inspId);
		if (inspResultObj.getSuccess()) {
			var inspScriptModel = inspResultObj.getOutput();
			var inspModel = inspScriptModel.getInspection();
			var inspActivity = inspModel.getActivity();
			var inspContactFname = inspActivity.getContactFname();
			var inspContactMname = inspActivity.getContactMname();
			var inspContactLname = inspActivity.getContactLname();
			var inspContactName = inspActivity.getContactName();

			//aa.print("inspContactFname = " + inspContactFname);
			//aa.print("inspContactMname = " + inspContactMname);
			//aa.print("inspContactLname = " + inspContactLname);
			//aa.print("inspContactName = " + inspContactName);
	
			var userResult = aa.person.getUser(inspContactFname,inspContactMname,inspContactLname);
			if (userResult.getSuccess()) {
				userContactId = userResult.getOutput().getUserID();
			}
			//aa.print("userContactId = " + userContactId);
		}
		
		addAdHocTask("WF_ADHOC", "Inspection Review", "Inspection ID " + inspId  + " " + " Inspection Type " + inspType, userContactId); 
		
	}
}