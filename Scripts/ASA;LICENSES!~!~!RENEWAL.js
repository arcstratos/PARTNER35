//if (matches(appTypeString, allowedRecTypes[recType])) { 
	var olduseAppSpecificGroupName = useAppSpecificGroupName;
	useAppSpecificGroupName = true;
	var isUpdate = getAppSpecific("NAME MODIFICATION.Update Name");
	useAppSpecificGroupName = olduseAppSpecificGroupName;
	if ((isUpdate == "Yes" || isUpdate == "Y") && !appHasCondition("Licensing General", null, "Proof of Legal Name", null)) {
		addStdCondition("Licensing General", "Proof of Legal Name");
		editCapConditionStatus("Licensing General", "Proof of Legal Name","Pending","Applied");
	}
//}