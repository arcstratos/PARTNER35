// UPDATE_ALT_ID_FROM_PARENT
// 10/04/2019 - updating for new reporting record types and decrement Facility Reports month
// 10/18/2019 - fixed Facility Reporting, adjusted for change in default record mask
// 10/24/2019 - fixed Facility Reporting Fees, adjusted for change in default record mask and fixed quarter calc
// 11/01/2019 - fixed reporting records date extensions
// 11/22/2019 - added check for Management parent when processing Franchise/Enforcement

	//showDebug = true;

	var capTypeArray = cap.getCapType().toString().split("/");

	/************************************************
	logDebug("capTypeArray[0] = " + capTypeArray[0]);
	logDebug("capTypeArray[1] = " + capTypeArray[1]);
	logDebug("capTypeArray[2] = " + capTypeArray[2]);
	logDebug("capTypeArray[3] = " + capTypeArray[3]);
	*************************************************/
	
	var parentId = getParent(capId);
	//objectExplore1(parentId);
	parentCapTypeStr = aa.cap.getCap(parentId).getOutput().getCapType().toString();	// Convert cap type to string ("Building/A/B/C")
	parentTypeArray = parentCapTypeStr.split("/");
	logDebug("Parent Record Type: " + parentCapTypeStr);

	if (parentId) {

		//Facilities Records
		if (capTypeArray[1] == "Facilities" && matches(capTypeArray[2],"Application","Reporting","Enforcement"))
		{
			logDebug("Modifying Record ID for Facilities Record Type");
		
			var parentId = getParent(capId);
			var parentAltId = parentId.getCustomID();
			var parentNumber = parentAltId.substring(4,parentAltId.length());

			/********************************************/
			logDebug("parentId = " + parentId);
			logDebug("parentAltId = " + parentAltId);
			logDebug("parentNumber = " + parentNumber);
			/********************************************/
			
			var capAltId = capId.getCustomID();
			var capAltIdHead = capAltId.substring(0,4);
			var capAltIdTail = capAltId.substring(8,capAltId.length());
			
			if (capTypeArray[2] == "Reporting"){
				//Decrement month
				var altMonth = 0;
				altMonth = +capAltIdTail.substring(capAltIdTail.length()-2,capAltIdTail.length());
				//logDebug("altMonth = " + altMonth);

				var altYear = 0;
				altYear = +capAltIdTail.substring(capAltIdTail.length()-5,capAltIdTail.length()-3);
				//logDebug("altYear = " + altYear);
				
				altMonth = altMonth - 1;
				
				// decrement year if new month is December
				if (altMonth == 0) {
					altMonth = 12;
					altYear = altYear -1;
				}
				var strAltMonth = "0" + String(altMonth);
				strAltMonth = strAltMonth.substring(strAltMonth.length-2, strAltMonth.length);
				var strAltYear = String(altYear);
				
				//logDebug("New altMonth = " + strAltMonth);
				//logDebug("New altYear = " + strAltYear);

				capAltIdTail = capAltIdTail.substring(0,capAltIdTail.length()-5) + strAltYear + "-" + strAltMonth;
		
			}

			logDebug("capAltId = " + capAltId);
			//logDebug("capAltIdHead = " + capAltIdHead);
			//logDebug("capAltIdTail = " + capAltIdTail);

			var newCapAltId = capAltIdHead + parentNumber + capAltIdTail;
			
			//logDebug("new capAltId = " + newCapAltId);

			var updateResult = aa.cap.updateCapAltID(capId, newCapAltId);

			if (updateResult.getSuccess()) {
				logDebug("Updated  record AltId to " + newCapAltId + ".");
			}
			else {
					logDebug("** ERROR: Failed to update the AltID for " + capAltId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
			}
			
		} 
		//Franchise Records
		if (capTypeArray[1] == "Franchise" && matches(capTypeArray[2],"Changes","Management","Enforcement"))
		{
			logDebug("Modifying Record ID for Franchise Record Type");
		
			//var parentId = getParent(capId);
			var parentAltId = parentId.getCustomID();
			var parentNumber = parentAltId.substring(6,parentAltId.length());
			
			logDebug("parentId = " + parentId);
			logDebug("parentAltId = " + parentAltId);
			logDebug("parentNumber = " + parentNumber);
			
			var capAltId = capId.getCustomID();
			var capAltIdHead = capAltId.substring(0,6);
			var capAltIdTail = capAltId.substring(12,capAltId.length());
			
			if (parentTypeArray[2] == "Management"){
				parentNumber = parentNumber.substring(0,parentNumber.length()-5);
				logDebug("Updated parentNumber to " + parentNumber);
			}
			
			logDebug("capAltId = " + capAltId);
			logDebug("capAltIdHead = " + capAltIdHead);
			logDebug("capAltIdTail = " + capAltIdTail);

			var newCapAltId = capAltIdHead + parentNumber + capAltIdTail;
			
			logDebug("new cap Id = " + newCapAltId);

			var updateResult = aa.cap.updateCapAltID(capId, newCapAltId);

			if (updateResult.getSuccess()) {
				logDebug("Updated  record AltId to " + newCapAltId + ".");
			}
			else {
					logDebug("** ERROR: Failed to update the AltID for " + capAltId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
			}
			
		} 
		if (capTypeArray[1] == "Franchise" && matches(capTypeArray[2],"Reporting"))
		{
			logDebug("Modifying Record ID for Franchise Record Type" + capTypeArray[2] + "/" + capTypeArray[3]);
				
			if (matches(capTypeArray[3],"Diversion","Contract Reporting"))
			{
			
				//var parentId = getParent(capId);
				var parentAltId = parentId.getCustomID();
				//var parentNumber = parentAltId.substring(6,parentAltId.length());
				var parentNumber = parentAltId.substring(6,parentAltId.length()-5);

				
				logDebug("parentId = " + parentId);
				logDebug("parentAltId = " + parentAltId);
				logDebug("parentNumber = " + parentNumber);
				
				var capAltId = capId.getCustomID();
				var capAltIdHead = capAltId.substring(0,6);
				var capAltIdMid = capAltId.substring(12,(capAltId.length()-4));
				//var capAltIdYear = capAltId.substring(25,(capAltId.length()-2));
				//var capAltIdMonth = capAltId.substring(27,capAltId.length());
				var capAltIdYear = capAltId.substring((capAltId.length()-4),(capAltId.length()-2));
				var capAltIdMonth = capAltId.substring((capAltId.length()-2),capAltId.length());

				logDebug("capAltId = " + capAltId);
				logDebug("capAltIdHead = " + capAltIdHead);
				logDebug("capAltIdMid = " + capAltIdMid);
				logDebug("capAltIdYear = " + capAltIdYear);
				logDebug("capAltIdMonth = " + capAltIdMonth);

				var newMonth = capAltIdMonth - 1;
				var newYear = capAltIdYear;
				if (newMonth == 0) {
					newMonth = 12;
					newYear = newYear -1;
				}
				if (newMonth >0 && newMonth <10) {
					newMonth = "0" + newMonth;
				} 
				
				var capAltIdTail = capAltIdMid + newYear + newMonth;
				var newCapAltId = capAltIdHead + parentNumber + capAltIdTail;
				
				logDebug("new cap Id = " + newCapAltId);

				var updateResult = aa.cap.updateCapAltID(capId, newCapAltId);

				if (updateResult.getSuccess()) {
					logDebug("Updated  record AltId to " + newCapAltId + ".");
				}
				else {
						logDebug("** ERROR: Failed to update the AltID for " + capAltId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
				}
			}
			if (matches(capTypeArray[3],"Fees"))
			{
			
				//var parentId = getParent(capId);
				var parentAltId = parentId.getCustomID();
				var parentNumber = parentAltId.substring(6,parentAltId.length()-5);
				
				logDebug("parentId = " + parentId);
				logDebug("parentAltId = " + parentAltId);
				logDebug("parentNumber = " + parentNumber);
				
				var capAltId = capId.getCustomID();
				var capAltIdHead = capAltId.substring(0,6); //FRA-C-
				var capAltIdMiddle = capAltId.substring(capAltId.length()-14,capAltId.length()-6); //RPT-FEES
				
				// get current quarter
				//todayDate = aa.date.getCurrentDate(); //----------------------------------------------
				var todayDate = new Date(); //(Year, month index zero based, day) //------------ Testing

				//var altYear = "" + sysDate.getYear().toString().substring(2,4);
				var altMonth = todayDate.getMonth()+1;
				var altYear = todayDate.getFullYear().toString().substring(2,4); 

				//aa.print("altMonth = " + altMonth);
				//altMonth = 1;
				var altQuarter = "-Q";
				if(matches(altMonth,1,2,3)) {altQuarter+="4"; altYear = altYear-1;}
				if(matches(altMonth,4,5,6)) altQuarter+="1";
				if(matches(altMonth,7,8,9)) altQuarter+="2";
				if(matches(altMonth,10,11,12)) altQuarter+="3";
				//newAltId += "-" + altYear + altQuarter;
				
				//var capAltIdTail = capAltId.substring(12,capAltId.length());
				var capAltIdTail = "-" + altYear + altQuarter;

				logDebug("capAltId = " + capAltId);
				logDebug("capAltIdHead = " + capAltIdHead);
				logDebug("capAltIdMiddle = " + capAltIdMiddle);
				logDebug("capAltIdTail = " + capAltIdTail);

				var newCapAltId = capAltIdHead + parentNumber + capAltIdMiddle + capAltIdTail;
				
				logDebug("new cap Id = " + newCapAltId);

				var updateResult = aa.cap.updateCapAltID(capId, newCapAltId);

				if (updateResult.getSuccess()) {
					logDebug("Updated  record AltId to " + newCapAltId + ".");
				}
				else {
						logDebug("** ERROR: Failed to update the AltID for " + capAltId + ". " + updateResult.getErrorType() + " : " + updateResult.getErrorMessage());
				}
			}
		} 

	} else {
		logDebug("No Parent: cannot apply alternative record id.");
	
	}
