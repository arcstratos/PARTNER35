//CTRCA;Sanitation!AB939!Reporting!NA
/*
id-78: AB939 Reporting Record ID Mask 
lwacht
02/28/2018, ghess: removing check for Monthly, this record type is alway quarterly
03/02/2018, ghess: added numeric extension if mutliple quarter
03/08/2018, ghess: modified alt id generation for quarters
04/04/2018, ghess: Added run Quarterly Report. Parameters incorrect, need report modified. Added access user login in. Left debug capComments in.
04/24/2018, ghess: changed runReport to async
04/25/2018, ghess: added code to update report date ranges. Also fixed extension when incrementing past 9.
04/27/2018, ghess: updated code to generate alt id extension, matches code in ASA
05/01/2018, ghess: Changed date for updating ASI fields from 2 to 4 (YYYYY) chars
05/03/2018, ghess: Added function call sendReportInThread() and associated code. Also added function updateReportingRecId()
04/18/2019, ghess: Added update permit status to "Pending" (Issue #39)
11/06/2019, ghess: Assigning parent stored in TMP record custom field
*/
try{
	// get stored parent id if exists
	var parentAltID = getAppSpecific("Parent Id")
	logDebug("parentAltID: " + parentAltID);
	if(parentAltID != null)
	{
		var parentCapId = aa.cap.getCapID(parentAltID).getOutput();
		addParent(parentCapId);
	}

	if(parentCapId){ 
	
		/***********************
		var rptFreq = false;
		var altYear = "" + sysDate.getYear().toString().substring(2,4);
		var altMonth = sysDate.getMonth();
		var altQuarter = "Q";
		//if(altMonth>6){ // 3/8/2018, ghess: modified per Ken & Ben
		///	altYear++;
		///}
		//should be previous quarter from current
		if(altMonth<4){
			altYear--;
		}
		//removing trimming of parent alt id
		//var parAltId =  parentCapId.getCustomID();
		//var altLen = parseInt(parAltId.length()) - 6;
		//var newAltId = parAltId.substring(0,altLen);
		var newAltId =  parentCapId.getCustomID();

		if(matches(altMonth,7,8,9)) altQuarter+="2";
		if(matches(altMonth,10,11,12)) altQuarter+="3";
		if(matches(altMonth,1,2,3)) altQuarter+="4";
		if(matches(altMonth,4,5,6)) altQuarter+="1";
		newAltId += "-" + altYear + altQuarter;
		
		//Search for duplicates alt ids. Add 2 digit extension if found
		var allRptChildren = getChildren("Sanitation/AB939/Reporting/NA",parentCapId); 
		//aa.print("Comparing newAltId: " + newAltId);
		var altIdIncrement = 0;
		
		//count any matching alt id's minus extensions
		for (x in allRptChildren)
		{
			childReportId = allRptChildren[x].getCustomID();
			//aa.print("childReportId = " + childReportId);
			//aa.print("stripped Id   = " + childReportId.substr(0,21));
			if (newAltId == childReportId.substr(0,21)){
				altIdIncrement += 1;
			}
		}
		//if found, add next extension count
		if (altIdIncrement>0) {
			//aa.print("altIdIncrement = " + altIdIncrement);
			var extn = "" + altIdIncrement;
			if (altIdIncrement < 10) {
				extn = "0" + altIdIncrement;
			}
			//extn = extn.substr(extn.length - 2); //substr(id.length - 1); 
			newAltId = newAltId + "-" + extn;
		}
		//aa.print("newAltId = " + newAltId);
		********************************/
		
		updateAppStatus("Pending","Updated from Reporting submittal.",parentCapId); //added 4/18/19

		var newAltId = updateReportingRecId(parentCapId);
		
		//copied from ACA_ONLOAD_AB939_REPORTING
		var begDate = false;
		var endDate = false;
		var currMonth = sysDate.getMonth();
		var currYear = "" + sysDate.getYear().toString().substring(0,4);

		var pastYear = currYear-1;

		if(matches(currMonth,1,2,3)){
			begDate = "10/01/"+pastYear;
			endDate = "12/31/"+pastYear;
		}
		if(matches(currMonth,4,5,6)) {
			begDate = "01/01/"+currYear;
			endDate = "03/31/"+currYear;
		}
		if(matches(currMonth,7,8,9)){
			begDate = "04/01/"+currYear;
			endDate = "06/30/"+currYear;
		} 
		if(matches(currMonth,10,11,12)) {
			begDate = "07/1/"+currYear;
			endDate = "09/30/"+currYear;
		} 
	
		logDebug("begDate: " + begDate);
		logDebug("endDate: " + endDate);
		//var AInfo = [];
		//loadAppSpecific(AInfo);
		editAppSpecific("Begin Date Range of Report", begDate);
		editAppSpecific("End Date Range of Report", endDate);


		//Update Alt Id and run report
		var updResult = aa.cap.updateCapAltID(capId, newAltId);
		
		if(updResult.getSuccess()){
			capId = aa.cap.getCapID(capId.getTrackingID()).getOutput() //refresh object
			logDebug("Alt ID updated to " + newAltId);

			//updated with quarterly report - 4/3/2017, ghess
			var publicUserModelResult = aa.publicUser.getPublicUserByPUser(publicUserID);

			if (!publicUserModelResult.getSuccess() || !publicUserModelResult.getOutput())  {
				logDebug("**WARNING** couldn't find public user " + publicUser + " " + publicUserModelResult.getErrorMessage());
			} else {
				var userId = publicUserModelResult.getOutput().getUserID();

				//createCapComment("capId = " + capId);
				//createCapComment("capId.getCustomID() = " + capId.getCustomID());
				//createCapComment("newAltId = " + newAltId);
				//createCapComment("publicUserID = " + publicUserID); 
				//createCapComment("userId = " + userId); 
				
				//Report Parameters
				var parameters = aa.util.newHashMap();
				parameters.put("agencyid", "LASAN");
				parameters.put("recordId", capId.getCustomID());
				parameters.put("pUserId", userId);

				//Function sendReportInThread Parameters
				itemCap = capId;
				itemCapIDString = capId.getCustomID();
				reportName = "AB939 Quarterly Report - EDMS";
				reportParamters = parameters;
				module = "Sanitation";
				reportUser = "ADMIN";
				emailFrom = sysFromEmail;
				emailTo = "";
				emailCC = "";
				emailSubject = "Async Test"
				emailContent = "This is a test of running report " + reportName + " for record " + itemCapIDString;
				saveReport = true;
				sendEmail = false;

				/*********************
				aa.print("itemCap = " + itemCap);
				aa.print("itemCapIDString = " + itemCapIDString);
				aa.print("reportName = " + reportName);
				aa.print("reportParamters = " +reportParamters );
				aa.print("module = " + module);
				aa.print("reportUser = " + reportUser);
				aa.print("emailFrom = " + emailFrom);
				aa.print("emailTo = " + emailTo);
				aa.print("emailCC = " + emailCC);
				aa.print("emailSubject = " + emailSubject);
				aa.print("emailContent = " + emailContent);
				aa.print("saveReport = " + saveReport);
				aa.print("sendEmail = " + sendEmail);
				**********************/

				sendReportInThread(itemCap,itemCapIDString,reportName,reportParamters,module,reportUser,emailFrom,emailTo,emailCC,emailSubject,emailContent,saveReport,sendEmail);

			}
		}else{
			logDebug("Error updating AltID: " +updResult.getErrorMessage());
			aa.sendMail(sysFromEmail, debugEmailAddress, "", "ERROR: CTRCA:Sanitation/AB939/Reporting/NA: ID-78" , "Error updating alt ID: "+ updResult.getErrorMessage() +". CapId: "+ capId);
		}

	}else{
		logDebug("No parent record found. Alt ID not updated.");
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  CTRCA:Sanitation/AB939/Reporting/NA: ID-78: " + err.message);
	logDebug(err.stack);
	aa.sendMail(sysFromEmail, debugEmailAddress, "", "ERROR: CTRCA:Sanitation/AB939/Reporting/NA: ID-78" , err);
}
