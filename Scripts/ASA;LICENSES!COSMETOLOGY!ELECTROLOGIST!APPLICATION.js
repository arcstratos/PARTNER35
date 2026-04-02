if (publicUser) {
	/*
	 * Title: Cosmetology/Barber Auto Exam/Issuance Application
	 * Date: 10/07/2018
	 * Task-ID: PRJAUT-2018-01078 US #1
	 * Author: Yazan Barghouth
	 */
	var olduseAppSpecificGroupName = useAppSpecificGroupName;
	useAppSpecificGroupName = true;
	var obtainedByVal = getAppSpecific("OCC OBTAINED BY.Occ Obtained By");
	var goodMoralVal = getAppSpecific("OCC GOOD MORAL CHARACTER 1.Good Moral Character Statement");
	useAppSpecificGroupName = olduseAppSpecificGroupName;
	if (!goodMoralVal || goodMoralVal == null) {
		goodMoralVal = "";
	}
	goodMoralVal = goodMoralVal.toUpperCase();

	if (obtainedByVal == "New Application" && (goodMoralVal == "Y" || goodMoralVal == "YES")) {
		closeTask("Background Review", "Completed", "by script obtained by/good moral", "by script obtained by/good moral");
	}

	/*
	 * Title: Cosmetology/Barber Auto Exam/Issuance Application
	 * Date: 10/07/2018
	 * Task-ID: PRJAUT-2018-01078 US #2
	 * Author: Yazan Barghouth
	 */
	var applicantCont = getContactByType("Applicant", capId);
	if (applicantCont && applicantCont.getMaskedSsn() != null && applicantCont.getMaskedSsn() != "") {
		closeTask("Application Review", "Application Review Complete", "by script SSN not null", "by script SSN not null");
	}

	/*
	 * Title: Cosmetology/Barber Auto Exam/Issuance Application
	 * Date: 10/07/2018
	 * Task-ID: PRJAUT-2018-01078 US #3
	 * Author: Yazan Barghouth
	 */
	if (isTaskStatus("Application Review", "Application Review Complete") && isTaskStatus("Background Review", "Completed")) {
		closeTask("Examination Status", "Eligible", "by script other tasks matched", "by script other tasks matched");
	}
}