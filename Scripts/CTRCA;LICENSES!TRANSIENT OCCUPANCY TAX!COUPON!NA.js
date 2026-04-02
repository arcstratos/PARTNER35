//CTRCA:LICENSES/TRANSIENT OCCUPANCY TAX/COUPON/NA

//update alt ID if needed
var currAltId = capId.getCustomID();
if (currAltId.length() <= 13){
	currAltId = currAltId.split("-");
	var capModel = aa.cap.getCap(capId).getOutput().getCapModel();
	var DetailDesc = capModel.getCapWorkDesModel().getDescription();
	var newAltId = "CP" + DetailDesc + "-" + currAltId[1];
	aa.cap.updateCapAltID(capId, newAltId);
	//repair broken parent relationship if needed
	if (!parentCapId){
		try{
			var DetailDescArr = DetailDesc.split("-");
			parentCapId = aa.cap.getCapID(DetailDescArr[0]+"-"+DetailDescArr[1]).getOutput();
			addParent(parentCapId);
		}
		catch(parentLinkE){
			logDebug("failed to find parent tax account" + parentLinkE);
		}
	}
}
else{
	logDebug("Skipping altID Update " + currAltId.length());
}

try{
	//auto advance workflow
	if (publicUser){
		closeTask("Reporting","Accepted","online submission","");
		closeTask("Payment","Paid","online payment","");
		updateAppStatus("Closed","online payment");
	}
	else{
			closeTask("Reporting","Accepted","paper submission","");
	}
}
catch(WFErr){
	logDebug("Workflow automation error: " + WFErr);
}

//copy contacts
try{
	copyContacts(parentCapId, capId);
}
catch(ContactCopyE){
	logDebug("Failed to copy contacts: " + ContactCopyE)
}
	