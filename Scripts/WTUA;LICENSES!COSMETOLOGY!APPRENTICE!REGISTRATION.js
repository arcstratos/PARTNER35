/*------------------------------------------------------------------------------------------------------/
| Program		: WTUA:LICENSES/COSMETOLOGY/APPRENTICE/REGISTRATION.js
| Event			: Event script
| Created by	: Asma'a Taijoon
/------------------------------------------------------------------------------------------------------*/
/*if (wfTask == "Registration Review" && wfStatus == "Permit Issued") {



	/**
	| SMS			: PRJAUT-2018-01273 - Apprentice List Update US #1
	| Created at	: 05/12/2018

	var parentsEst = getParents("Licenses/Cosmetology/Cosmetology Est Ltd/License");
	if (parentsEst != null && parentsEst.length != 0) {
		var parCapId = parentsEst[0];
		addOrUpdateAsitInApprenticeRegistrationRecord(false, parCapId);
	}

	var parentsEstLtd = getParents("Licenses/Cosmetology/Cosmetology Est/License");
	if (parentsEstLtd != null && parentsEstLtd.length != 0) {
		var parCapId = parentsEstLtd[0];
		addOrUpdateAsitInApprenticeRegistrationRecord(false, parCapId);
	}

} else */

if (wfTask == "Permit Status" && (wfStatus == "Completed" || wfStatus == "Withdrawn" || wfStatus == "Null and Void")) {
	/**
	| SMS			: PRJAUT-2018-00940 - Apprentice List Update US #5
	| Created at	: 05/12/2018  **/

	var parentsEst = getParents("Licenses/Cosmetology/Cosmetology Est/License");
	if (parentsEst != null && parentsEst.length != 0) {
		var parCapId = parentsEst[0];
		addOrUpdateAsitInApprenticeRegistrationRecord(true, parCapId);

	}

	var parentsEstLtd = getParents("Licenses/Cosmetology/Cosmetology Est Ltd/License");
	if (parentsEstLtd != null && parentsEstLtd.length != 0) {
		var parCapId = parentsEstLtd[0];
		addOrUpdateAsitInApprenticeRegistrationRecord(true, parCapId);

	}

}
/**
 * This function Add ASIT rows in parent license record /
 *  Or update existing ASIT row if conditions met
 * @param isUpdate
 * @param parentCapId
 */
function addOrUpdateAsitInApprenticeRegistrationRecord(isUpdate, parentCapId) {

	var olduseAppSpecificGroupName = useAppSpecificGroupName;
	useAppSpecificGroupName = true;
	var apprenticeTypeVal = getAppSpecific("COS APPRENTICE REG.Cos Apprentice Types");
	useAppSpecificGroupName = olduseAppSpecificGroupName;

	var apprenticeContact = getContactByType("Apprentice", capId);
	if (!isEmptyOrNull(apprenticeContact)) {
		var contactName = apprenticeContact.getContactName();
	}

	tableName = "APPRENTICE INFORMATION";

	row = new Array();
	tableValues = new Array();

	if (isUpdate) {

		var ASITable = loadASITable(tableName, parentCapId);
		var found = false;
		var appObj = null;
		if (ASITable != null && ASITable.length != "undefined" && ASITable.length != 0) {
			for (i in ASITable) {
				var permitNumber = ASITable[i]["Permit Number"].fieldValue;

				if (permitNumber + "" == capId.getCustomID() + "") {
					found = true;
					appObj = ASITable[i];
					break;
				} else {
					found = false;
				}
			}
			if (found == true) {
				if (appMatch("Licenses/Cosmetology/Cosmetology Est Ltd/License", parentCapId)) {
					appObj["Permit Status"].fieldValue = wfStatus;
					appObj["Final Permit Status Date"].fieldValue = wfDateMMDDYYYY;
				} else if (appMatch("Licenses/Cosmetology/Cosmetology Est/License", parentCapId)) {
					appObj["Permit Status"].fieldValue = wfStatus;
					appObj["Final Permit Status Date"].fieldValue = wfDateMMDDYYYY;
				}
				removeASITable(tableName, parentCapId);
				addASITable(tableName, ASITable, parentCapId);
			}
		}
	} else {
		if (appMatch("Licenses/Cosmetology/Cosmetology Est Ltd/License", parentCapId)) {
			row["Apprentice Type"] = new asiTableValObj("Apprentice Type", isEmptyOrNull(apprenticeTypeVal) ? " " : apprenticeTypeVal + "", "Y");
			row["Apprentice Name"] = new asiTableValObj("Apprentice Name", isEmptyOrNull(contactName) ? " " : contactName + "", "Y");
			row["Permit Number"] = new asiTableValObj("Permit Number", capId.getCustomID() + "", "Y");
			row["Permit Status"] = new asiTableValObj("Permit Status", "Active", "Y");
			row["Issue Date"] = new asiTableValObj("Issue Date", isEmptyOrNull(wfDateMMDDYYYY) ? " " : wfDateMMDDYYYY + "", "Y");
			row["Final Permit Status Date"] = new asiTableValObj("Final Permit Status Date", "", "Y");

		} else if (appMatch("Licenses/Cosmetology/Cosmetology Est/License", parentCapId)) {
			row["Apprentice Type"] = new asiTableValObj("Apprentice Type", isEmptyOrNull(apprenticeTypeVal) ? " " : apprenticeTypeVal + "", "Y");
			row["Apprentice Name"] = new asiTableValObj("Apprentice Name", isEmptyOrNull(contactName) ? " " : contactName + "", "Y");
			row["Permit Number"] = new asiTableValObj("Permit Number", capId.getCustomID() + "", "Y");
			row["Permit Status"] = new asiTableValObj("Permit Status", "Active", "Y");
			row["Issue Date"] = new asiTableValObj("Issue Date", isEmptyOrNull(wfDateMMDDYYYY) ? " " : wfDateMMDDYYYY + "", "Y");
			row["Expiration Date"] = new asiTableValObj("Final Permit Status Date", "", "Y");
		}
		tableValues.push(row);
		addASITable(tableName, tableValues, parentCapId);
	}

}
/**
 * Check value of param
 *
 * @param param
 */
function isEmptyOrNull(param) {
	return param == null || param === undefined || String(param) == "" || String(param) == "false";
}
/*------------------------------------------------------------------------------------------------------/
| Program		: WTUA:LICENSES/COSMETOLOGY/APPRENTICE/REGISTRATION.js
| Event			: Event script
| Created by	: AALTARAZI
/------------------------------------------------------------------------------------------------------*/


if (wfTask == "Registration Review" && wfStatus == "Permit Issued") {
	/**
	| SMS			: PRJAUT-2018-01271 - Cosmetology Apprentice Record Remasking
	| Created at	: 04/12/2018  **/
	var oldAltId = capId.getCustomID();
	var newAltId = oldAltId
	var appSuffix = "APP";

	var appIndex = isEmptyOrNull(oldAltId) ? " " : oldAltId.indexOf(appSuffix);
	if (appIndex != -1) {
		newAltId = oldAltId.substring(0, appIndex); // Remove the APP Suffix for Application
		updateAltID(newAltId + "PER");
		capId.setCustomID(newAltId + "PER");
	}

	/**
	| SMS			: PRJAUT-2018-00940 - Cosmetology Apprentice Registration #3
	| Created at	: 14/01/2019  **/
	var pCapId;
	var parents = getParents("Licenses/Cosmetology/Cosmetology Est Ltd/License");
	if (parents != null && parents.length == 0) {
		parents = getParents("Licenses/Cosmetology/Cosmetology Est/License");
	}

	if (parents != null && parents.length > 0) {
		pCapId = parents[0];
		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;
		var apprenticeTypeVal = getAppSpecific("COS APPRENTICE REG.Cos Apprentice Types");
		useAppSpecificGroupName = olduseAppSpecificGroupName;

		if (apprenticeTypeVal == "Cosmetology Apprentice")
			setExpirationDate(convertDate(dateAddMonths(null, 24)), capId);
		else if (apprenticeTypeVal == "Electrology Apprentice" || apprenticeTypeVal == "Manicuring Apprentice" || apprenticeTypeVal == "Esthetician Apprentice"
				|| apprenticeTypeVal == "Natural Hair Cultivation Apprentice") {
			setExpirationDate(convertDate(dateAddMonths(null, 6)), capId);
		}
		var ASITable = loadASITable("APPRENTICE INFORMATION", pCapId);
		for (var int = 0; int < ASITable.length; int++) {
			if (ASITable[int]["Permit Number"].fieldValue + "" == ""+oldAltId) {
				ASITable[int]["Permit Number"].fieldValue = capId.getCustomID();
				ASITable[int]["Permit Status"].fieldValue = cap.getCapStatus();
			}
		}
		removeASITable("APPRENTICE INFORMATION", pCapId);
		addASITable("APPRENTICE INFORMATION", ASITable, pCapId);
		//sendLicenseIssuedReportNotification(capId);
	}
}
/**
| SMS			: PRJAUT-2018-00940 - Cosmetology Apprentice Registration #4
| Created at	: 14/01/2019  **/
if (wfTask == "Permit Status" && !(wfStatus == "Completed" || wfStatus == "Withdrawn" || wfStatus == "Null and Void")) {
	var pCapId;
	var parents = getParents("Licenses/Cosmetology/Cosmetology Est Ltd/License");
	if (parents != null && parents.length == 0) {
		parents = getParents("Licenses/Cosmetology/Cosmetology Est/License");
	}
	if (parents != null && parents.length > 0) {
		pCapId = parents[0];
		var ASITable = loadASITable("APPRENTICE INFORMATION", pCapId);
		for (var int = 0; int < ASITable.length; int++) {
			if (ASITable[int]["Permit Number"].fieldValue + "" == capId.getCustomID() + "")
				ASITable[int]["Permit Status"].fieldValue = cap.getCapStatus();
		}
		removeASITable("APPRENTICE INFORMATION", pCapId);
		addASITable("APPRENTICE INFORMATION", ASITable, pCapId);
	}
}

function setExpirationDate(date, pCapID) {
	var exp = aa.expiration.getLicensesByCapID(pCapID).getOutput();
	if (exp && exp.getB1Expiration() != null) {
		theMonth = String(parseInt(date.getMonth() + 1));
		theDay = String(parseInt(date.getDate()));
		theYear = String(parseInt(date.getFullYear()));
		var expiration = theMonth + "/" + theDay + "/" + theYear;
		var expDateTime = aa.date.parseDate(expiration);
		exp.setExpDate(expDateTime);
		aa.expiration.editB1Expiration(exp.getB1Expiration());
	}

}
