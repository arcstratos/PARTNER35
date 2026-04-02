//WTUA:SANITATION/FACILITIES/APPLICATION/NA
//Update: 10/15/2019, ghess - copy all contacts
//        10/30/2019, ghess - Overwrite some Custom Lists in parent Facility record
//        11/01/2019, ghess - corrected ASI Frequency copy to parent

//Workflow config correction
if (wfTask == "Application Intake") {
	if (wfStatus == "C&D Application") {
		closeTask("recycLA Application Package");
	} else {
		if (wfStatus == "recycLA Application") {
			closeTask("CD Application Package");
		}
	}
}

// Scripts 132 155
if(wfTask == "Close" && wfStatus == "Closed")
	{
	// Update Contacts on parent Faility record
	var parentCapId = getParent();
	var parentContacts = new Array;
	var parentCapContactResult = aa.people.getCapContactByCapID(parentCapId);
	if (parentCapContactResult.getSuccess()) {
		var parentContacts = parentCapContactResult.getOutput();
	}
	// update all contact types per Lacey 10/9/2019
	
	//var childContacts = new Array;
	//var childCapContactResult = aa.people.getCapContactByCapID(capId);
	//if (childCapContactResult.getSuccess()) {
	// var childContacts = childCapContactResult.getOutput();
	//}
	 
	// Remove parent contacts
	for (xx in parentContacts) {
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
	}

	// Add child contacts
	copyContacts(capId, parentCapId);

	
	/**********************************************************************************************
	for (yy in childContacts) {
	 if(childContacts[yy].getCapContactModel().getContactType() == "Applicant"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Applicant"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }
	  
	 if(childContacts[yy].getCapContactModel().getContactType() == "Emergency"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Emergency"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }
	  
	 if(childContacts[yy].getCapContactModel().getContactType() == "Company"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Company"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }
	 if(childContacts[yy].getCapContactModel().getContactType() == "Facility DBA"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Facility DBA"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }  
	 if(childContacts[yy].getCapContactModel().getContactType() == "Business President"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Business President"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }  
	 if(childContacts[yy].getCapContactModel().getContactType() == "Business Owner"){
	  for (xx in parentContacts) {
	   if(parentContacts[xx].getCapContactModel().getContactType() == "Business Owner"){
		aa.people.removeCapContact(parentCapId, parentContacts[xx].getPeople().getContactSeqNumber());
		}
	   }
	  }  
	 }
	copyContactsByType(capId, parentCapId, "Application");
	copyContactsByType(capId, parentCapId, "Emergency");
	copyContactsByType(capId, parentCapId, "Company");
	copyContactsByType(capId, parentCapId, "Facility DBA");
	copyContactsByType(capId, parentCapId, "Business President");
	copyContactsByType(capId, parentCapId, "Business Owner");
	****************************************************************************************************/
	
	// Update ASI on parent Facility record
	//editAppSpecific("Renewal Due Date", getAppSpecific("Renewal Due Date",thisFacilityCapId),newCapID);
				//editAppSpecific("Application Type", getAppSpecific("Application Type",thisFacilityCapId),newCapID);
				
	editAppSpecific("Property/Lot Zoning of the Facility", getAppSpecific("Property/Lot Zoning of the Facility"),parentCapId);
	editAppSpecific("Do you have a Permit or Certificate?", getAppSpecific("Do you have a Permit or Certificate?"),parentCapId);
	editAppSpecific("Type of Permit/Certificate", getAppSpecific("Type of Permit/Certificate"),parentCapId);
	editAppSpecific("Permit/Certificate Number", getAppSpecific("Permit/Certificate Number"),parentCapId);
	editAppSpecific("Waste Type(s) as permitted by Regulatory Agency", getAppSpecific("Waste Type(s) as permitted by Regulatory Agency"),parentCapId);
	editAppSpecific("Permitted maximum tons/cy per operating day/week/month", getAppSpecific("Permitted maximum tons/cy per operating day/week/month"),parentCapId);
	editAppSpecific("Units", getAppSpecific("Units"),parentCapId);
	editAppSpecific("Frequency", getAppSpecific("Frequency"),parentCapId);
	editAppSpecific("Current operational status", getAppSpecific("Current operational status"),parentCapId);
	editAppSpecific("Modifications", getAppSpecific("Modifications"),parentCapId);
	editAppSpecific("Explanation of Modifications", getAppSpecific("Explanation of Modifications"),parentCapId);

	//request to overwrite tables 10/30/2019 - Cassi
	removeASITable("HOURS OF OPERATION",parentCapId);
	removeASITable("TONNAGE INFORMATION",parentCapId);
	removeASITable("SCALE DEVICE REGISTRATION ID",parentCapId);
	removeASITable("REGULATORY PERMITS",parentCapId);
		
	copyASITablesIgnore(capId, parentCapId,"CERTIFICATIONS,FACILITY COMMUNICATION LOG","NA");
	}
	
function copyASITablesIgnore(pFromCapId, pToCapId) {
	// Function dependencies on addASITable()
	// par3 is optional 0 based string array of table to ignore
	var itemCap = pFromCapId;

	var gm = aa.appSpecificTableScript.getAppSpecificTableGroupModel(itemCap).getOutput();
	var ta = gm.getTablesArray()
		var tai = ta.iterator();
	var tableArr = new Array();
	var ignoreArr = new Array();
	var limitCopy = false;
	if (arguments.length > 2) {
		ignoreArr = arguments[2].split(",");
		if(ignoreArr != null)
			{limitCopy = true;}
	}
	if (arguments.length > 3) {
		ignoreColumnStr = arguments[3];
	}
	while (tai.hasNext()) {
		var tsm = tai.next();

		var tempObject = new Array();
		var tempArray = new Array();
		var tn = tsm.getTableName() + "";
		var numrows = 0;

		//Check list
		if (limitCopy) {
			var ignore = false;
			for (var i = 0; i < ignoreArr.length; i++)
				if (ignoreArr[i] == tn) {
					ignore = true;
					break;
				}
			if (ignore)
				continue;
		}
		if (!tsm.rowIndex.isEmpty()) {
			var tsmfldi = tsm.getTableField().iterator();
			var tsmcoli = tsm.getColumns().iterator();
			var readOnlyi = tsm.getAppSpecificTableModel().getReadonlyField().iterator(); // get Readonly filed
			var numrows = 1;
			while (tsmfldi.hasNext()) // cycle through fields
			{
				if (!tsmcoli.hasNext() ) // cycle through columns
				{
					var tsmcoli = tsm.getColumns().iterator();
					tempArray.push(tempObject); // end of record
					var tempObject = new Array(); // clear the temp obj
					numrows++;
				}
				var tcol = tsmcoli.next();
				var tval = tsmfldi.next();

				var readOnly = 'N';
				if (readOnlyi.hasNext()) {
					readOnly = readOnlyi.next();
				}
				if(ignoreColumnStr.indexOf(tcol.getColumnName()) == -1){
					var fieldInfo = new asiTableValObj(tcol.getColumnName(), tval, readOnly);
					tempObject[tcol.getColumnName()] = fieldInfo;
					//tempObject[tcol.getColumnName()] = tval;
				}
				else{
					var fieldInfo = new asiTableValObj(tcol.getColumnName(), null, readOnly);
					tempObject[tcol.getColumnName()] = fieldInfo;	
					
				}
			}

			tempArray.push(tempObject); // end of record
		}

		addASITable(tn, tempArray, pToCapId);
		logDebug("ASI Table Array : " + tn + " (" + numrows + " Rows)");
	}
}