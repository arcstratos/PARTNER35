var hearReq = false;
var sale2Minor = false;

var feeInfo = new Array(); 
var viosForHearing = "";
appCounty = getCountyValue(capId);
var POD = countyLookUp("CName",appCounty);

assignDepartment_Custom(POD);

if (typeof(VIOLATIONINFO) == "object"){
	if (VIOLATIONINFO.length >0){
		for (vI in VIOLATIONINFO){
			var vioCited = VIOLATIONINFO[vI]["Violation"];
			var vioCounts = VIOLATIONINFO[vI]["Number of Counts"];
			feeInfo = lookup("TABC_Violations",vioCited).split("|");
			
			updateFee(feeInfo[1],"CITATION","FINAL",vioCounts,"Y","N");
			
			if (vioCited == "Sale of Alcoholic Beverage or Beer to Minor" || vioCited  == "Minor in Possession"){
				sale2Minor = true;
			}
			if (VIOLATIONINFO[vI]["Hearing Required"] == "Yes" || VIOLATIONINFO[vI]["Hearing Required"]  == "Y"){
				hearReq = true;
				viosForHearing += vioCited + "<br>";
			}			
			
			
		}
	}
}
if(hearReq && !isTaskActive("Hearing")){
	loopTask("Citation Status","Hearing Requested","Requested by Inspector or Inspection result","");
	updateTask("Hearing","Legal Review",viosForHearing,"");
}

var licCitConds = new Array(); 
licCitConds = getLicenseConditions("Citation", "Applied","Outstanding citation fines exist","Notice"); 
if (licCitConds.length <= 0 && balanceDue > 0) 
	addLicenseStdConditionWGroup("","Citation","Outstanding citation fines exist");

if (sale2Minor){
	logDebug("editing Ref LP Sale to Minor"); 
	var saleToMinorCount = editRefLPASI("Sale To Minor",1);

	citParentId = getParent();
var citParAltID = citParentId.getCustomID();
	capLPs = getLicenseProfessional(citParentId);
	
	for (cL in capLPs)
		aa.licenseProfessional.removeLicensedProfessional(capLPs[cL]);
		
	logDebug("Refreshing License LP");
	copyLicenseProfWASI(capIDString,citParAltID);
	


	if (saleToMinorCount >1){
		if (!isTaskActive("Sale To Minor","ABC TASKS")) 
			addAdHocTaskWithAssignDept("ABC TASKS","Multiple Sale To Minor","Multiple Sale to Minor Citations have been issued","TABC/NA/NA/LEGAL/NA/NA/NA");
			
		licStMConds = new Array(); 
		licStMConds = getLicenseConditions("Citation", "Applied","Sale To Minor","Notice"); 
		if (licStMConds.length <= 0) 
			addLicenseStdConditionWGroup("","Citation","Sale To Minor");
	}
}


