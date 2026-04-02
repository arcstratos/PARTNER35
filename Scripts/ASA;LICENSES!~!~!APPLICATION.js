    /**
	* Schedules inspection and updates editContactTemplateInfo based on Vetaran Status
	* @memberOf ASA
	* @example ASA:Licence Application///

	@requires
	updateAppNameToContactName('Applicant')
	setFileDate(sysDate)
	//assessApplicationFee();

    */
logDebug("setting fileDate");
cap.setFileDate(sysDate);
