//ISA:LICENSES/LIQUOR/*/* 
//Auto schedule the follow up Business License Inspection
/*
var inspResultObj = aa.inspection.getInspection(capId, inspId);
			if (inspResultObj.getSuccess()) {
				var currentInsp = inspResultObj.getOutput();
				var inspUserObj = aa.person.getUser(currentInsp.getInspector().getFirstName(), currentInsp.getInspector().getMiddleName(), currentInsp.getInspector().getLastName())
						.getOutput();
				var currInspector = inspUserObj.getUserID();
            }

if(inspType == 'Business License Inspection'){
    scheduleInspection('Follow Up Business License Inspection', 365,currInspector,null,'Follow Up Business License Inspection auto-scheduled 1 year after initial Business License Inspection');
}
*/