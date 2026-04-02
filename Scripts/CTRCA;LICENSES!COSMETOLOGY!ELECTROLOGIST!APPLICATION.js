	var olduseAppSpecificGroupName = useAppSpecificGroupName;
	useAppSpecificGroupName = true;
	var obtainedByVal = getAppSpecific("OCC OBTAINED BY.Occ Obtained By");
	var goodMoralVal = getAppSpecific("OCC GOOD MORAL CHARACTER 1.Good Moral Character Statement");
	useAppSpecificGroupName = olduseAppSpecificGroupName;
	
	var applicantCont = getContactByType("Applicant", capId);
	var contactSSN = applicantCont.getMaskedSsn();

	if (!goodMoralVal || goodMoralVal == null) {
		goodMoralVal = "";
	}
	goodMoralVal = goodMoralVal.toUpperCase();

	/*
	 * Title: Cosmetology/Barber Auto Exam/Issuance Application
	 * Date: 10/07/2018
	 * Task-ID: PRJAUT-2018-01078 US #3
	 * Author: Yazan Barghouth
	 */
	if (isTaskStatus("Application Review", "Application Review Complete") && isTaskStatus("Background Review", "Completed")) {
		closeTask("Examination Status", "Eligible", "by script other tasks matched", "by script other tasks matched");
	}
	/*
	 * Title:  Cosmetologist/Barber Application Workflow Automation
	 * Date:  31/10/2018
	 * Task-ID: PRJAUT-2018-01209 US #1
	 * Author: Asma'a Taijoon
	 */
	if (applicantCont && contactSSN != null && obtainedByVal == "New Application" && goodMoralVal == "YES") {
		closeTask("Background Review", "Not Applicable", "closed by script", "closed by script");
		closeTask("Application Review", "Application Review Complete", "by script SSN not null", "by script SSN not null");
		updateTask("Examination Status", "Eligible", "updated by script", "updated by script");
	}
	/*
	 * Title:  Cosmetologist/Barber Application Workflow Automation
	 * Date:  31/10/2018
	 * Task-ID: PRJAUT-2018-01209 US #2
	 * Author: Asma'a Taijoon
	 */
	else if (obtainedByVal == "Reciprocal" && goodMoralVal == "YES") {
		closeTask("Background Review", "Not Applicable", "closed by script", "closed by script");
		updateTask("Application Review", "Ready for Application Review", "updated by script", "updated by script");
		updateTask("Examination Status", "Exam Determination", "updated by script", "updated by script");
	}
	/*
	 * Title:  Cosmetologist/Barber Application Workflow Automation
	 * Date:  31/10/2018
	 * Task-ID: PRJAUT-2018-01209 US #3
	 * Author: Asma'a Taijoon
	 */
	else if (goodMoralVal == "NO") {
		updateTask("Background Review", "Pending Review", "updated by script", "updated by script");
		updateTask("Application Review", "Ready for Application Review", "updated by script", "updated by script");
		updateTask("Examination Status", "Exam Determination", "updated by script", "updated by script");
	}
