//Schedule Meter Bagging Inspections and assign them to AIRKULLA for Minneapolis ROW Parking Meter demo 12/12/23

if (wfTask == "Meter Shop" && wfStatus == "Meter Hooding") {
	scheduleInspectDate('Meter Bagging Inspection', AInfo["Start Work Date"]);
	scheduleInspectDate('Meter Bagging Removal Inspection', AInfo["End Work Date"]);
    
			var inspectionIdArray = new Array();
			var inspResultObj = aa.inspection.getInspections(capId);
			if (inspResultObj.getSuccess()) {
				inspList = inspResultObj.getOutput();
				for (xx in inspList) {
					var inspectionIdNumber = inspList[xx].getIdNumber();
					var idInspType = inspList[xx].getInspectionType();
                    logDebug(idInspType + "Inspection ID: " + inspectionIdNumber);
                    
					if (idInspType == "Meter Bagging Inspection" || idInspType =="Meter Bagging Removal Inspection") {
						// inspectionIdArray.push(inspectionIdNumber);
						//logDebug("inspectionIdNumber : " + inspectionIdNumber); 
						assignInspection(inspectionIdNumber,"AIRKULLA");
					   }
                    }
            }

}

