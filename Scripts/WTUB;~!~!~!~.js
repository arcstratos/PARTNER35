if(matches(currentUserID,"ADMIN","JPLAISTED","CLI","MWRIGHT","DBROWN")){
  showMessage = true; 
  showDebug = true;
}

if (wfTask == "Surveyor Review" && wfStatus == "Approved" && balanceDue > 0) {
	cancel = true;
	comment("Record balance is not $0.");
}

if (wfTask == "Permit Issuance" && wfStatus == "Issued" && parcelConditionExists("Building Permit")) {
	cancel = true;
	showMessage = true;
	comment('<font color=red><b>There is a condition on this parcel that will not allow a permit to be issued.</b></font>');
}