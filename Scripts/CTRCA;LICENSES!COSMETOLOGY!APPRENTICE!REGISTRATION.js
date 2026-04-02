/*------------------------------------------------------------------------------------------------------/
| Program		: CTRCA:LICENSES/COSMETOLOGY/APPRENTICE/REGISTRATION.js
| Event			:
|
| Usage			:
| Notes			: auto generated Record Script by Accela Eclipse Plugin
| Created by	: AALTARAZI
| Created at	: 13/01/2019 11:34:43
|
/------------------------------------------------------------------------------------------------------*/

if (parentCapId != null) {
	/**
	| SMS			: PRJAUT-2018-00940 - Cosmetology Apprentice Registration #2
	| Created at	: 14/01/2019  **/
	//Add new record in APPRENTICE INFORMATION ASIT
	var tableValues = new Array();
	row = new Array();
	var oldvalue = useAppSpecificGroupName;
	useAppSpecificGroupName = true;
	var sysDate = aa.date.getCurrentDate();
	var sysDateMMDDYYYY = dateFormatted(sysDate.getMonth(), sysDate.getDayOfMonth(), sysDate.getYear(), "MM/DD/YYYY");
	var contactName = []
	var apprenticeCont = getApprenticeContacts(capId)
	if (apprenticeCont) {
		if (!matches(""+apprenticeCont.getFirstName() ,"","null", "undefined")) contactName.push(""+apprenticeCont.getFirstName())
		if (!matches(""+apprenticeCont.getMiddleName() ,"","null", "undefined")) contactName.push(""+apprenticeCont.getMiddleName())
		if (!matches(""+apprenticeCont.getLastName() ,"","null", "undefined")) contactName.push(""+apprenticeCont.getLastName())
	}
	row["Apprentice Type"] = new asiTableValObj("Apprentice Type", getAppSpecific("COS APPRENTICE REG.Cos Apprentice Types") + "", "Y");
	row["Apprentice Name"] = new asiTableValObj("Apprentice Name", contactName.join(" ") + "", "Y");
	row["Permit Number"] = new asiTableValObj("Permit Number", capId.getCustomID() + "", "Y");
	row["Permit Status"] = new asiTableValObj("Permit Status", "Pending", "Y");
	row["Issue Date"] = new asiTableValObj("Issue Date", sysDateMMDDYYYY + "", "Y");
	tableValues.push(row);
	addASITable("APPRENTICE INFORMATION", tableValues, parentCapId);

	/**
	| SMS			: PRJAUT-2018-00940 - Cosmetology Apprentice Registration #1
	| Created at	: 05/12/2018  **/
	//Edit ASI
	editAppSpecific("INTERNAL USE ONLY L2K DATA.NCSBN ID", parentCapId.getCustomID());
	useAppSpecificGroupName = oldvalue;
}

function getApprenticeContacts(conCapId) {
	var capContactArray = new Array();
	var capContactResult = aa.people.getCapContactByCapID(conCapId);
	if (capContactResult.getSuccess()) {
		capContactArray = capContactResult.getOutput();
	}
	for ( var index in capContactArray) {
		var contact = capContactArray[index].getCapContactModel();
		var contactType = contact.getContactType();
		var peopleObj = contact.getPeople();
		if (contactType == "Apprentice") {
			return peopleObj;
		}

		return false;
	}
}
