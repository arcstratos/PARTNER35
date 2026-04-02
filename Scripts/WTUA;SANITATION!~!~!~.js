//WTUA:SANITATION/*/*/*
// Latest Update: 
//	ghess, 04/27/18 - correcting Renewal Issuance notification
//	ghess, 05/01/18 - updating expiration status when close
//	ghess, 05/02/18 - updating report parameters for AB939 Approval Letter 
//	ghess, 05/02/18 - added record type check for closing expiration status 
//	ghess, 06/05/18 - limited record id to access application for Approval Letter
//	ghess, 10/02/18 - Added check to prevent duplicate close (Tab 05_15_2018 #2)
//	ghess, 01/30/19 - Moved code to WTUA:Sanitation/AB939/*/*

/******************************
// Requested per meeting 1/8/18, updated to not write over existing close app statuses (4/13/18)
	if(!("Review Hauler".equals(wfTask) && "Permit Not Required".equals(wfStatus))){
		if(isTaskActive("Closed")){
			if (capStatus.indexOf("Close") < 0) {
				closeTask("Closed","Closed","Closed via script");
			} else {
				closeTask("Closed",capStatus,"Closed via script");
			}
			if (appTypeArray[1] == "AB939" && (appTypeArray[2] == "Permit" || appTypeArray[2] == "Application")) {
				licEditExpInfo("Inactive", null);
			}
		}
	}
******************************/

/* 	id-50: Scr: Audit Junior 
	lwacht
If
	1. A task is set to a status of "Audit Required"
Then(Action) 
	1. Create child Audit Record "Sanitation/Finance/Audit/NA"
	2. Copy record details (there is no APO, so can use createChild)
	ghess: attach child to Application record (top family level) per Ben 1/17/2018
	Uses custom functions getProjectParent() and updateChildAltID()
 */
 try{
	if(wfStatus=="Audit Required"){
		// redoing based on updated requirements from Shu & Ben 3/2/2018
		// get current alt id
		//var capAltId = aa.cap.getCapID(capId).getOutput();
		var capAltId = capId.getCustomID();

		//create child audit record off application parent
		var childCap = createChild("Sanitation","Finance","Audit","NA", capName);
		
		//copy data
		copyContacts(capId,childCap); // Added per meeting 1/8/2017, ghess

		//rename alt id
		updateAuditRecId(capAltId, childCap);
	}
}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation///: ID-50: " + err.message);
	logDebug(err.stack);
}
 
/* 	id-57: Scr: Enforcement Junior 
	lwacht
	ghess: updated with copy contacts and child id masking (1/5/2018)
 */
 /*******************************************************
 try{

	if(matches(wfTask, "Renewal Review", "Monitoring", "CM Reporting Review") &&  
	   matches(wfStatus, "Internal Verification", "Referred to Enforcement", "Enforcement Issue")){
		 var childCap = createChild("Sanitation","AB939","Enforcement", "NA", capName);
		 copyContacts(capId,childCap);
		 updateChildAltID(capId,childCap,"Sanitation/AB939/Enforcement/NA","-E");
	} else if (wfStatus == "Referred to Enforcement") { //added 4/11/18, in haste
		 var childCap = createChild("Sanitation","AB939","Enforcement", "NA", capName);
		 copyContacts(capId,childCap);
		 updateChildAltID(capId,childCap,"Sanitation/AB939/Enforcement/NA","-E");	
	}
 }catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation///: ID-57: " + err.message);
	logDebug(err.stack);
}

//Email Notifications - assigned templates 3/21/2018
try{
	
	//var eTemplate = "QUARTERLY REPORT DUE";
	if(wfTask == "Application Package" && wfStatus=="Incomplete"){
		SendNotificationToCapContacts("AB939 INCOMPLETE");	
	}
//	if(wfTask == "Application Package" && (wfStatus=="Duplicate" || wfStatus=="Does Not Qualify")){
//		SendNotificationToCapContacts("AB939 INCOMPLETE");	
//	}
	if(wfTask == "Revenue Review" && (wfStatus=="Fees Assessed" || wfStatus=="Late Fees Assessed")){
		SendNotificationToCapContacts("AB939 FEES ASSESSED");	
	}
	if(wfTask == "Permit Issuance" && wfStatus=="Issued"){
		SendNotificationToCapContacts("AB939 APPROVED");
		//removed per Shu 4/4/18...
		//runReportAttach(capId,"AB939 Approval Letter - EDMS"); //runs but no attaching, set report to save to EDMS

		}
	if(wfTask == "Report Submittal" && wfStatus=="Incomplete"){
		SendNotificationToCapContacts("AB939 INCOMPLETE");	
	}
	if(wfTask == "Material Tracking" && wfStatus=="Hauler Notified"){
		SendNotificationToCapContacts("AB939 NOTIFY HAULER");	
	}
	if(wfTask == "Permit Renewal Package" && wfStatus=="Incomplete"){
		SendNotificationToCapContacts("AB939 INCOMPLETE");	
	}
	if(wfTask == "Renewal Issuance" && wfStatus=="Issued"){
		SendNotificationToCapContacts("AB939 PERMIT CONFIRMATION");	//changed from AB939 APPROVED per Functional Tests, 4/27/18
		var thisYear = "" + sysDate.getYear().toString().substring(0,4);
		//aa.print("capId.getCustomID().substring(0,4) = " + capId.getCustomID().substring(0,10));
		runReportAttach(capId,"AB939 Approval Letter - SandP","prmRecordID", capId.getCustomID().substring(0,10),"prmCurrentYear", thisYear); //runs but doesn't attach, set report to save to EDMS
	}
	//if(wfTask == "Case Opened" && wfStatus=="Incomplete"){ //removed per Shu 4/4/2018
	//	SendNotificationToCapContacts("AB939 INCOMPLETE");	
	//}
	if(wfTask == "939 Enforcement Review" && (wfStatus=="Violation" || wfStatus=="Potential Violation")){
		SendNotificationToCapContacts("AB939 VIOLATION");	
	}
	if(wfTask == "Compliance Phase" && (wfStatus=="Permit Revocation Notice" || wfStatus=="Permit Suspension Notice" || wfStatus=="Notice of Penalty Assessment")){
		SendNotificationToCapContacts("AB939 PERMIT NOTICE");	
	}
	if(wfTask == "Appeal Review" && wfStatus=="Board Rescind"){
		SendNotificationToCapContacts("AB939 BOARD RESCIND");	
	}

}catch(err){
    logDebug("A JavaScript Error occurred:  WTUA:Sanitation///: Email Notification: " + err.message);
	logDebug(err.stack);
}
**************************************************************************/

