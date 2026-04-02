//PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #1
if (matches(appTypeArray[3],"Relicensure","Specialty Application"))
{
	if (isWorkflowCompleteForLicenseIssuance())
	{
		var parentCapId = getParent();
		logDebug(parentCapId.getCustomID())
		var tempASIT = loadASITable("COS SERVICES RENDERED", parentCapId);
		var deactivatedASIT = new Array();
		var arrExistingServicesRendered = {};

		for (var i in tempASIT)
		{
			var rowASIT = tempASIT[i];
			logDebug("Found existing parent service: " + rowASIT["Services Rendered"]);
			if (rowASIT["Status"].fieldValue == "Active" && matches(AInfo[rowASIT["Services Rendered"]],"CHECKED"))
			{
				logDebug("Service should remain active.");
				arrExistingServicesRendered[rowASIT["Services Rendered"]] = true;
			}
			else
			{
				logDebug("Service no longer provided by Child record.");
				if (matches(rowASIT["Status"],"Active"))
				{
					logDebug("Deactivating as it was still active on Parent");
					rowASIT["Status"] = new asiTableValObj("Status", "Inactive", "Y");
					rowASIT["End Date"] = new asiTableValObj("End Date", jsDateToMMDDYYYY(new Date()),"Y");
				}
			}
			tempASIT[i] = rowASIT;
			logDebug("");
		}

		logDebug("Finished modifying table of existing cos services. Count: " + arrExistingServicesRendered.length);
		for (var ij in arrExistingServicesRendered)
			logDebug(ij + ": " + arrExistingServicesRendered[ij]);

		var possibleServices = getStandardChoiceArray("Cosmetology Services");
		for (var k in possibleServices)
		{
			logDebug("Going through the possible services... " + possibleServices[k]["value"] + ": " + AInfo[possibleServices[k]["value"]]);
			if (matches(AInfo[possibleServices[k]["value"]],"CHECKED") && ! arrExistingServicesRendered[possibleServices[k]["value"]] )
			{
				logDebug("Since it was checked in ASI, but not in services rendered, adding to list.");
				var row = new Array();
				row["Services Rendered"] = new asiTableValObj("Services Rendered", possibleServices[k]["value"], "N");
				row["Status"] = new asiTableValObj("Status", "Active", "N");
				row["Issue Date"] = new asiTableValObj("Issue Date", jsDateToMMDDYYYY(new Date()), "N");
				row["End Date"] = new asiTableValObj("End Date", "", "N");
				tempASIT.push(row);
			}
			else
			{
				logDebug("Service was unchecked or existed in already rendered services.");
			}
		}


		// drop existing table
		removeASITable("COS SERVICES RENDERED", parentCapId);

		// update the previously existing table
		addASITable("COS SERVICES RENDERED", tempASIT, parentCapId);

		//addASITForCosServices(capId);

		// Update LP custom list
		maintainLPLookup(parentCapId);

		if (matches(appTypeArray[3],"Specialty Application")) closeTask("Application Status", "License Issued", "", "")
		if (matches(appTypeArray[3],"Relicensure")) closeTask("Relicensure Status", "License Issued", "", "")
		updateAppStatus("License Issued", "", capId);

	}
}
