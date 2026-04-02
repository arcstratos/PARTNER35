/***************************************
* Mike Linscheid
* Common functionality for Post License Issuance
*
*/
var thisScript = "POST_LICENSE_ISSUE"
try {
	function logDebugLocal(str) {
		logDebug("--" + thisScript + ": " + str)
	}
	logDebugLocal("Begin POSTSCRIPT")
	eval(getScriptText("INCLUDES_RECORD", null, false));

	////// Get Parent License id
	var appRecord = new Record(capId);
	var appRecordTypeArray = appRecord.getCapType().toString().split("/")
	var licList = appRecord.getParents(appRecordTypeArray[0] + "/" + appRecordTypeArray[1] + "/" + appRecordTypeArray[2] + "/License", null, "R")
	var licRecord = (licList.length > 0) ? licList[0] : null

	// Update Created By value for RE Salesperson and Non Prin A Brokers, transfer process setting to created by Employer
	if (appMatch("Licenses/Real Estate/Salesperson/Application", appRecord.capId) || appMatch("Licenses/Real Estate/Non Prin Associate Broker/Application", appRecord.capId)) {
		try {
			appCreatedBy = aa.cap.getCap(appRecord.capId).getOutput().getCapModel().getCreatedBy();
			aa.cap.updateCreatedAccessBy4ACA(licRecord.capId, appCreatedBy, "Y", "Y");
		}
		catch(e) {
			logDebug("ERROR ("+thisScript+") Updated Created By: " + e);
		}
	}


	////// Generate new Record id
	logDebugLocal("Remask License")
	var oldAltId = licRecord.capId.getCustomID()
	if (appMatch("Licenses/Real Estate/Branch Office/Application", appRecord.capId)) {
		var RealEstate_BranchOffice = new RealEstate_BranchOfficeObject(licRecord.capId);
		var newLicIdString = RealEstate_BranchOffice.getLicenseMask(appRecord.capId);
	} else if (appMatch("Licenses/Pharmacy/Remote Pharmacy/Application", appRecord.capId)) {
		var remPharmObj = new RemotePharmacy();
        var newLicIdString = remPharmObj.generateRemPharmLicenseID(appRecord.capId); //Drop "APP$$yy$$"
    } else {
		var newLicIdString = generateAltID(appRecord.capId);
	}
	var bUpdateAltIDResult = updateAltID(newLicIdString, licRecord.capId);

	if (bUpdateAltIDResult) {
		licRecord.capId.setCustomID(newLicIdString);
		licRecord = new Record(licRecord.capId);
	} else {
		// If we were not able to updateAltID then assign back to system generated ID
		logDebug("(" + thisScript + ") Unable to updateAltID to " + newLicIdString + " reverting to " + oldAltId)
		newLicIdString = oldAltId;
	}
	newLicCap = aa.cap.getCap(licRecord.capId).getOutput();

	////// Expiration Date Override
	if (matches(""+getAppSpecific("One Year License Issuance Override", appRecord.capId), "CHECKED", "Yes", "yes" )) {
		overrideDate = new Date()
		overrideDate.setFullYear(overrideDate.getFullYear() +1)
		licRecord.setExpirationDate(overrideDate)
	}
	if (matches(""+getAppSpecific("Two Year Issuance Override", appRecord.capId), "CHECKED", "Yes", "yes" )) {
		overrideDate = new Date()
		overrideDate.setFullYear(overrideDate.getFullYear() +2)
		licRecord.setExpirationDate(overrideDate)
	}
	/*else if (appMatch("Licenses/Midwifery/Midwife/License", licRecord.capId)){
		overrideDate = new Date()
		overrideDate.setFullYear(overrideDate.getFullYear() +1)
		licRecord.setExpirationDate(overrideDate)
	}*/

	////// Extra Day at Issueance
	//logDebugLocal("Extend Expiration Date +1 day")
	var newExpDate = licRecord.getExpirationDate()
	/*if (newExpDate) {
		newExpDate.setDate(newExpDate.getDate() + 1)
		licRecord.setExpirationDate(newExpDate)
	}*/
	var newExpDateMMDDYYYY = jsDateToASIDate(newExpDate)

	try {
		logDebugLocal("Manage License Holder and LP")
		var vLicenseType = "" + lookup("LICENSED PROFESSIONAL TYPE LOOKUP", appRecordTypeArray[0] + "/" + appRecordTypeArray[1] + "/" + appRecordTypeArray[2] + "/License");
		var adddressType = changeContactToLicenseHolder(licRecord.capId) || "Mailing"
		updateAppNameToContactName("License Holder", licRecord.capId);
		// Get the License Holder Contact
		var licHolderContactObj = new getContactObj(licRecord.capId, "License Holder");
		setPrimaryContactAddress(licHolderContactObj, [ adddressType ])

		// Set the Fingerprint Expiration Date
		try {
			setFingerprintExpirationDate(newExpDateMMDDYYYY, licRecord.capId);
		} catch (err) {
			logDebug("**WARN (setFingerprintExpirationDate) there was an error setting fingerprint expiration date: " + err.message)
		}
		// Using the Contact, create a Reference License Professional
		licHolderContactObj.createRefLicProf(newLicIdString, vLicenseType, adddressType, LICENSESTATE);
		// Get the Reference License Professional we just created
		var licProObj = new licenseProfObject(newLicIdString, vLicenseType);

		if (licProObj.valid) {
			// BusinessName2 Field on the Reference License Professional is repourposed for License Status
			licProObj.refLicModel.setBusinessName2("Active");
			licProObj.refLicModel.setStateLicense(newLicIdString);
			licProObj.refLicModel.setLicenseIssueDate(newLicCap.getFileDate());
			licProObj.refLicModel.setLicenseExpirationDate(aa.date.parseDate(newExpDateMMDDYYYY));
			if (AInfo["County"]) {
				licProObj.refLicModel.setInsuranceCo(AInfo["County"]);
				logDebug("COUNTY " + AInfo["County"]);
			} else
				logDebug("NO COUNTY FILED FROM CUSTOM FIELD");
			licProObj.updateRecord()
			licHolderContactObj.linkRefContactWithRefLicProf(newLicIdString, vLicenseType);
			licProObj.copyToRecord(licRecord.capId, true);
			licProObj.setPrimary(licRecord.capId, "Y");
		}
	} catch (err) {
		logDebugLocal("Error with License Holder and LP: " + err.message)
	}

	editFirstIssuedDate(sysDateMMDDYYYY, licRecord.capId);

	/*-------------------------------------------------------------------
	| SMS			: PRJAUT-2018-00939 - Cosmetology School Branch US#3
	| Created by	: AALTARAZI
	| Created at	: 16/01/2019
	/-------------------------------*/
	if (appMatch("Licenses/Cosmetology/Cosmetology School Branch/Application")) {

		var schoolLicParents = getParents("Licenses/Cosmetology/Cosmetology School/License");
		if (schoolLicParents != null && schoolLicParents.length != 0) {
			var schoolLicId = schoolLicParents[0];

			//Copy Expiration from parent License
			copyExpiration(schoolLicId, licRecord.capId);
			//Copy Licensed Prof from parent LicensedProf
			//copyLicensedProf(schoolLicId, licRecord.capId);
		}
	}

	////// Default Workflow
	/*
	logDebugLocal("Begin Workflow JSON Rules")
	// execute standard script to set default workflow statuses
	// CONF_WTUA_DEFAULT_WORKFLOW initializes the "rules" variable
	eval(getScriptText("INCLUDES_WF_RULES_CTRCA", null, false));
	eval(getScriptText("CONF_CTRCA_DEFAULT_WORKFLOW",null,false));
	// use "rules" JSON variable from CONF_ script
	saveId = capId
	capId = newLicId
	process_WF_JSON_Rules(rules);
	capId = saveId
	*/

	///// Update License Workflow
	logDebugLocal("Set License Workflow to Active")
	licRecord.updateTaskAndHandleDisposition("License Status", "Active", "Updated via " + thisScript + " Script")
	//updateTask("License Status", "Active","Updated via "+thisScript+" Script", "", "", newLicId);

	///// add License to set
	logDebugLocal("Add License to set")
	addIssuedLicenseToSet(licRecord.capId);

	//PRJAUT-2018-00941 - Pharmacist In Charge  US #3 - 01/20/2019 - Asma'a Taijoon
	if (appMatch("Licenses/Pharmacy/Pharmacy/Application", capId) || appMatch("Licenses/Pharmacy/Remote Pharmacy/Application", capId)) {
		//addHistoryPharAsitLic(licRecord.capId)
		var picNum = "" + getAppSpecific("Pharmacist License Number", appRecord.capId)
		var picName = "" + getAppSpecific("Pharmacist Name", appRecord.capId)
		var picCapObj = aa.cap.getCapID(picNum)
		var picCapId = (picCapObj.getSuccess()) ? picCapObj.getOutput() : picNum

		var PICManagmentObj = new PICManagmentObject(appRecord.capId)
		PICManagmentObj.addPharmacyPic(licRecord.capId, picCapId, picName, sysDateMMDDYYYY)
	}

	//PRJAUT-2018-00945 - Pharmacist In Charge - Wholesale  US #2 - 01/20/2019 - Asma'a Taijoon
	else if (appMatch("Licenses/Pharmacy/Wholesale Distributor/Application", capId)) {
		//addHistoryWholesaleAsitLic(licRecord.capId);
		var compliancePerson = "" + getAppSpecific("Designated Compliance Person", appRecord.capId)
		if (compliancePerson == "Michigan Licensed Pharmacist") {
			var picNum = "" + getAppSpecific("Michigan Pharmacist License Number", appRecord.capId)
			var picCapObj = aa.cap.getCapID(picNum)
			var picCapId = (picCapObj.getSuccess()) ? picCapObj.getOutput() : picNum
		} else if (compliancePerson == "Non-Michigan Licensed Pharmacist") {
			var picCapId = "" + getAppSpecific("Non Michigan Pharmacist License Number", appRecord.capId)
		} else {
			var picCapId = "Facility Manager"
		}
		var picState = "" + getAppSpecific("State of Licensure", appRecord.capId)

		var picName = "" + getAppSpecific("Name", appRecord.capId)

		var PICManagmentObj = new PICManagmentObject(appRecord.capId)
		if (!matches(picName, "", "null", "undefined")) {
			PICManagmentObj.addWholesalePic(licRecord.capId, picCapId, picName, sysDateMMDDYYYY, picState)
		}
	}

	//PRJAUT-2018-00943 - Pharmacist In Charge - Manufacturer US #2 - 01/20/2019 - Asma'a Taijoon
	else if (appMatch("Licenses/Pharmacy/Manufacturer/Application", capId)) {
		//addHistoryManufacturerAsitLic(licRecord.capId);
		var picLocation = "" + getAppSpecific("Pharmacist License Location", appRecord.capId)
		if (picLocation == "Michigan Licensed Pharmacist") {
			var picNum = "" + getAppSpecific("Michigan Pharmacist License Number", appRecord.capId)
			var picCapObj = aa.cap.getCapID(picNum)
			var picCapId = (picCapObj.getSuccess()) ? picCapObj.getOutput() : picNum
		} else {
			var picCapId = "" + getAppSpecific("Non Michigan Pharmacist License Number", appRecord.capId)
		}
		var picState = "" + getAppSpecific("State of Licensure", appRecord.capId)

		var picName = getAppSpecific("Pharmacist Name", appRecord.capId)

		var PICManagmentObj = new PICManagmentObject(appRecord.capId)
		PICManagmentObj.addManufacturerPic(licRecord.capId, picCapId, picName, sysDateMMDDYYYY, picState)
	} else
	//PRJAUT-2018-01293 - Licenses/Pharmacy/Pharmacy Technician/Temp License set to null - 01/21/2019
	if (appMatch("Licenses/Pharmacy/Pharmacy Technician/Application", capId)) {
		setTemporaryLicense2Null("Licenses/Pharmacy/Pharmacy Technician/Temp License", capId, "LIC_LICENSE");
	} else
	//PRJAUT-2018-01279 - Licenses/Pharmacy/Pharmacy Technician/Temp License set to null - 01/21/2019
	if (appMatch("Licenses/Physicians Assistant/Physicians Assistant/Application", capId)) {
		setTemporaryLicense2Null("Licenses/Physicians Assistant/Physicians Assistant/Temp License", capId, "LIC_LICENSE");
	} else
	//PRJAUT-2018-01279 - Licenses/Pharmacy/Pharmacy Technician/Temp License set to null - 01/21/2019
	if (appMatch("Licenses/Pharmacy/Pharmacist/Relicensure", capId)) {
		setTemporaryLicense2Null("Licenses/Pharmacy/Pharmacist/Temp License", capId, "LIC_RELICENSURE_FULL");
	}

	//PRJAUT-2018-01278 -  Optometrist Specialty Tracking and Fees Specialty Application US #1 - 12/19/2018 - Asma'a Taijoon
	var parentCapId = getParentByCapId(capId);
	addOrUpdateOptometristSpecialtyAsit(parentCapId);

	//PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #1 - 11/22/2018 - Asma'a Taijoon
	addASITForCosServices(capId);

	//PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #2 - 11/25/2018 - Asma'a Taijoon
	var lpType = "Cosmetology Establishment Limited";
	addASITfromLicRecToLP(licRecord.capId, lpType);

	///// Create realtionship between parent License and Grandparent License
	if (licRecord) {
		var grandparentLic = null
		var grandparentLicList = appRecord.getParents("", null, "Amendment")
		if (grandparentLicList.length == 0) {
			grandparentLicList = appRecord.getParents("", null, "R")
			grandparentLicList = grandparentLicList.concat(appRecord.getParents("", null, "APPLICATION"))
		}

		var parentLicType = appRecordTypeArray[0] + "/" + appRecordTypeArray[1] + "/" + appRecordTypeArray[2] + "/License"
		for (g in grandparentLicList) {
			if (appMatch("Licenses/*/*/License", grandparentLicList[g].capId) && !appMatch(parentLicType, grandparentLicList[g].capId)) {
				logDebugLocal("Setting " + grandparentLicList[g].altId + " as parent of " + licRecord.altId)
				aa.cap.createAppHierarchy(grandparentLicList[g].capId, licRecord.capId);

				logDebugLocal("Removing relationship between " + grandparentLicList[g].altId + " as parent of " + appRecord.altId)
				aa.cap.removeAppHierarchy(grandparentLicList[g].capId, appRecord.capId);
			}
		}

		//PRJAUT-2019-00124 Occ Sub-License Expiration Date Match US#1 Yazan Barghouth 4/7/2019
		if (grandparentLicList && grandparentLicList.length > 0) {
			var copyGP2SubLicResult = copyExpDateMainToSubLic(grandparentLicList[0].capId, licRecord.capId, [ 'Licenses/Barbers/Barber Inst/Application',
					'Licenses/Cosmetology/Cosmetology Inst/Application', 'Licenses/Cosmetology/Cosmetology Ltd Inst/Application',
					'Licenses/Cosmetology/Electrology Inst/Application', 'Licenses/Cosmetology/Electrology Ltd Inst/Application',
					'Licenses/Cosmetology/Esthetician Ltd Inst/Application', 'Licenses/Cosmetology/Manicuring Ltd Inst/Application',
					'Licenses/Cosmetology/Nat Hair Cultivation Ltd Inst/Application','Licenses/Cosmetology/Cosmetology School Branch/Application',
                    'Licenses/Pharmacy/Remote Pharmacy/License' ]);
		}//grandparentLicList
	}

	/////Special Volunteer Post Issuance
	if (appMatch("Licenses/Health/Special Volunteer/Application", appRecord.capId)) {
		var svObject = new SpecialVolunteerObject(appRecord.capId)
		svObject.licenseIssuanceUpdates()
	}

	///// Application Auto-Issuance
	if (matches("" + aa.env.getValue("EventName"), "ApplicationSubmitAfter", "ConvertToRealCAPAfter")) {
		if (appMatch("Licenses/Barbers/Barber Student/Application", appRecord.capId)) {
			/**
			| SMS           : PRJAUT-2018-01211 - Barber Student Auto Issue #1 Done By Asma'a Taijoon
			| SMS           : PRJAUT-2018-01211 - Barber Student Auto Issue #2 Done By ALAA ALTARAZI
			| Created at    : 15/01/2019  **/
			try {
				//US #2
				appRecord.updateTaskAndHandleDisposition("Background Review", "Completed", "Updated via EMSE Script")
				//US #1
				appRecord.updateTaskAndHandleDisposition("Application Review", "Application Review Complete", "Updated via EMSE Script")
				appRecord.updateTaskAndHandleDisposition("Application Status", "License Issued", "Updated via EMSE Script")
			} catch (errr) {
				logDebug("ERROR: An error occured in " + thisScript + ": " + errr.message + " at line " + errr.lineNumber)
			}
		}
	}

	///// Controlled Substance / Drug
	var csAndDrugJSON = getScriptText("CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED")
	var csAndDrugAllowedLicenses = (csAndDrugJSON == "") ? {} : JSON.parse(csAndDrugJSON)
	var thisLicenseType = appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/" + "License"

	// Controlled Substance
	try {
		if (csAndDrugAllowedLicenses.LICENSES_ALLOWED_CONTROLLED_SUBSTANCE.indexOf(thisLicenseType) >= 0) {
			/**************************************
			* Mike Linscheid
			* SMS: PRJAUT-2018-00884
			*/
			var CSLicenseObj = new CSLicenseObject()
			if (appMatch("Licenses/*/*/Application", appRecord.capId)) {
				CSLicenseObj.approvalOfParentHealthApp(appRecord.capId)
			}
		} else {
			logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Controlled Substance License")
		}
	} catch (err) {
		logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
	}

	//Drug Control
	try {
		if (csAndDrugAllowedLicenses.LICENSES_ALLOWED_DRUG_CONTROL.indexOf(thisLicenseType) >= 0) {
			if (appMatch("Licenses/*/*/Application", appRecord.capId)) {
				var DrugControlLicenseObj = new DrugControlLicenseObject()
				DrugControlLicenseObj.approvalOfParentHealthApp(appRecord.capId)
			}
		} else {
			logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Drug Control License")
		}
	} catch (err) {
		logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
	}

	// Drug Treatment
	try {
		if (csAndDrugAllowedLicenses.LICENSES_ALLOWED_DRUG_TREATMENT.indexOf(thisLicenseType) >= 0) {
			if (appMatch("Licenses/*/*/Application", appRecord.capId)) {
				var DrugTreatmentLicenseObj = new DrugTreatmentLicenseObject()
				DrugTreatmentLicenseObj.approvalOfParentHealthApp(appRecord.capId)
			}
		} else {
			logDebug("**INFO " + thisLicenseType + " is not allowed to apply for a Drug Treatment License")
		}
	} catch (err) {
		logDebug("Error checking for " + thisLicenseType + " record type in CONF_CUSTOM_CONTROLLED_SUBSTANCE_AND_DRUG_ALLOWED:" + err.message)
	}

	///// Controlled Substance Stand Alone Issuance
	if (appMatch("Licenses/Pharmacy/Controlled Substance/Application", appRecord.capId)) {
		var CSLicenseObj = new CSLicenseObject()
		CSLicenseObj.issueCsOnExistingParentLic(appRecord.capId, licRecord.capId)
	}

	///// Drug Control Stand Alone Issuance
	if (appMatch("Licenses/Pharmacy/Drug Control/Application", appRecord.capId)) {
		var DrugControlLicenseObj = new DrugControlLicenseObject()
		DrugControlLicenseObj.issueOnExistingParentLic(appRecord.capId, licRecord.capId)
	}

	///// Drug Treatment Stand Alone Issuance
	if (appMatch("Licenses/Pharmacy/Drug Treatment Prog Prescriber/Application", appRecord.capId)) {
		var DrugTreatmentLicenseObj = new DrugTreatmentLicenseObject()
		DrugTreatmentLicenseObj.issueOnExistingParentLic(appRecord.capId, licRecord.capId)
	}

	///// Controlled Substance Automated Device Stand Alone Issuance
	if (appMatch("Licenses/Pharmacy/CS Automated Device/Application", appRecord.capId)) {
		var CSDeviceLicenseObj = new CSDeviceLicenseObject()
		CSDeviceLicenseObj.issueCsOnExistingParentLic(appRecord.capId, licRecord.capId)
	}


	if (appMatch("Licenses/Real Estate/Salesperson/Application", appRecord.capId)) {
        RealEstate_Salesperson = new RealEstate_SalespersonObject(licRecord.capId);
        RealEstate_Salesperson.licenseIssue(appRecord.capId);
	}
	else if (appMatch("Licenses/Real Estate/Prin Associate Broker/Application", appRecord.capId)) {
        RealEstate_PrinAssociateBroker = new RealEstate_PrinAssociateBrokerObject(licRecord.capId);
        RealEstate_PrinAssociateBroker.licenseIssue(appRecord.capId);
	}
	else if (appMatch("Licenses/Real Estate/Non Prin Associate Broker/Application", appRecord.capId)) {
        RealEstate_NonPrinAssociateBroker = new RealEstate_NonPrinAssociateBrokerObject(licRecord.capId);
        RealEstate_NonPrinAssociateBroker.licenseIssue(appRecord.capId);
	}

	else if (appMatch("Licenses/Real Estate/Broker Individual/Application", appRecord.capId)) {
        //RealEstate_BrokerIndividual = new RealEstate_BrokerIndividualObject(licRecord.capId);
        //RealEstate_BrokerIndividual.licenseIssue(appRecord.capId);
	}
	else if (appMatch("Licenses/Real Estate/Broker Company/Application", appRecord.capId)) {
        RealEstate_BrokerCompany = new RealEstate_BrokerCompanyObject(licRecord.capId);
        RealEstate_BrokerCompany.licenseIssue(appRecord.capId);
	}
	else if (appMatch("Licenses/Real Estate/Branch Office/Application", appRecord.capId)) {
        RealEstate_BranchOffice = new RealEstate_BranchOfficeObject(licRecord.capId);
        RealEstate_BranchOffice.licenseIssue();
	}
	
    if(appMatch("Licenses/Pharmacy/Remote Pharmacy/Application", appRecord.capId)) {
        var rpObj = new RemotePharmacy();
        
        //Get the main Pharmacy License (grandparent) for the application again JIC
		var gpCapId = getParentByCapId(licRecord.capId);
        logDebugLocal("Retrived grand parent record: " + gpCapId.getCustomID());
        //update grandparent table after issuance
        if(gpCapId) rpObj.updatePharmacyRemoteTableOnIssuance(gpCapId, licRecord.capId, appRecord.capId);
	}
	
	var limitRenAndRelic = new LimitedRenewalRelicensureObj(licRecord.capId);
	limitRenAndRelic.setRenewalRelicensureMaximum();

	////// Update Workflow of Application
	appRecord.updateTaskAndHandleDisposition("Application Status", "License Issued", "Updated via EMSE Script") 
	maintainLPLookup(licRecord.capId);

	///// END Send Notification
	logDebugLocal("Send Notification")
	try {
		sendLicenseIssuedReportNotification(licRecord.capId);
	} catch (err) {
		logDebug("Error sendLicenseIssuedReportNotification: " + err.message)
	}
	

} catch (err) {
	logDebug("ERROR: An error occured in " + thisScript + ": " + err.message + " at line " + err.lineNumber);
	logDebug(err.stack);
}
