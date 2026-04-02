//WTUA;SANITATION!FACILITIES!ENFORCEMENT!NA
//Script 167
//Update 11/5/2019, changed comment for closedTasks
if (wfTask == "Case Opened") {
	if (wfStatus == "Notice of Suspension") {
		closeTask("Case Opened","Notice of Suspension");
		activateTask("Notice of Suspension");
		setTask("Closed","N","N"); //not sure why Closed is getting activated
	} else {
		if (wfStatus == "Notice of Revocation") {
			closeTask("Case Opened","Notice of Revocation");
			activateTask("Notice of Revocation");
			setTask("Closed","N","N")
		}
	}
}
