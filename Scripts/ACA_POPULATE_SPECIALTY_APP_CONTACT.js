//TODO Yazan 4/15/2019: DELETE IF NOT USED IN OTHER PLACES contact page removed from pageflow,
//script moved to CTRCA:LICENSES/COSMETOLOGY/COSMETOLOGY EST LTD/SPECIALTY APPLICATION

/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_POPULATE_SPECIALTY_APP_CONTACT.js
| Event			: Event script
| SMS			: PRJAUT-2019-00078 - Apply Business-based Contact to Specialty Application in ACA
| Created by	: Asma'a Taijoon
| Created at	: 31/03/2019
/------------------------------------------------------------------------------------------------------*/
/*------------------------------------------------------------------------------------------------------/
 | START User Configurable Parameters
 |
 |     Only variables in the following section may be changed.  If any other section is modified, this
 |     will no longer be considered a "Master" script and will not be supported in future releases.  If
 |     changes are made, please add notes above.
 /------------------------------------------------------------------------------------------------------*/
var showMessage = false; // Set to true to see results in popup window
var showDebug = false; // Set to true to see debug messages in popup window
var useAppSpecificGroupName = false; // Use Group name when populating App
// Specific Info Values
var useTaskSpecificGroupName = false; // Use Group name when populating Task
// Specific Info Values
var cancel = false;
/*------------------------------------------------------------------------------------------------------/
 | END User Configurable Parameters 
 /------------------------------------------------------------------------------------------------------*/
var startDate = new Date();
var startTime = startDate.getTime();
var message = ""; // Message String
var debug = ""; // Debug String
var br = "<BR>"; // Break Tag

var useSA = false;
var SA = null;
var SAScript = null;
var bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_FOR_EMSE");
if (bzr.getSuccess() && bzr.getOutput().getAuditStatus() != "I") {
	useSA = true;
	SA = bzr.getOutput().getDescription();
	bzr = aa.bizDomain.getBizDomainByValue("MULTI_SERVICE_SETTINGS", "SUPER_AGENCY_INCLUDE_SCRIPT");
	if (bzr.getSuccess()) {
		SAScript = bzr.getOutput().getDescription();
	}
}

if (SA) {
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", SA));
	eval(getScriptText(SAScript, SA));
} else {
	eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
}

eval(getScriptText("INCLUDES_CUSTOM"));

function getScriptText(vScriptName) {
	var servProvCode = aa.getServiceProviderCode();
	if (arguments.length > 1)
		servProvCode = arguments[1]; // use different serv prov code
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		var emseScript = emseBiz.getScriptByPK(servProvCode, vScriptName, "ADMIN");
		return emseScript.getScriptText() + "";
	} catch (err) {
		return "";
	}
}

var cap = aa.env.getValue("CapModel");
var asiGroups = cap.getAppSpecificInfoGroups();
var capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");

/*------------------------------------------------------------------------------------------------------/
 | Start ACA_POPULATE_SPECIALTY_APP_CONTACT
 /-----------------------------------------------------------------------------------------------------*/
try {
	var parentCapId = getParentByCapId(capId);

	if (parentCapId != null && parentCapId != "") {
		var licHolderArr = [ "License Holder" ];
		copyContactFromParent4ACA(cap, parentCapId, licHolderArr);
	}
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_POPULATE_SPECIALTY_APP_CONTACT
 /-----------------------------------------------------------------------------------------------------*/
/**
 *This Method copy contact from parent to current record as types entered
 * 
 * @param currentRecordCapModel
 * @param parentCapId
 * @param typesArray
 */
function copyContactFromParent4ACA(currentRecordCapModel, parentCapId, typesArray) {
	contactsGroup = currentRecordCapModel.getContactsGroup();
	if (contactsGroup.size() > 0) {
		return;
	}
	var t = aa.people.getCapContactByCapID(parentCapId);
	if (t.getSuccess()) {
		capPeopleArr = t.getOutput();
		for (cp in capPeopleArr) {
			if (typesArray != null && !arrayContainsValue(typesArray, capPeopleArr[cp].getCapContactModel().getPeople().getContactType())) {
				continue;
			}
			capPeopleArr[cp].getCapContactModel().setCapID(null);
			contactAddFromUser4ACA(currentRecordCapModel, capPeopleArr[cp].getCapContactModel());
			return;
		} //for all contacts from parent
	} //get parent contacts success
}
/**
 * 
 * @param capModel
 * @param contactModel
 */
function contactAddFromUser4ACA(capModel, contactModel) {
	var theContact = contactModel.getPeople();
	var capContactModel = aa.proxyInvoker.newInstance("com.accela.aa.aamain.people.CapContactModel").getOutput();
	capContactModel.setContactType(theContact.getContactType());
	capContactModel.setFirstName(theContact.getFirstName());
	capContactModel.setMiddleName(theContact.getMiddleName());
	capContactModel.setLastName(theContact.getLastName());
	capContactModel.setFullName(theContact.getFullName());
	capContactModel.setEmail(theContact.getEmail());
	capContactModel.setPhone2(theContact.getPhone2());
	capContactModel.setPhone1CountryCode(theContact.getPhone1CountryCode());
	capContactModel.setPhone2CountryCode(theContact.getPhone2CountryCode());
	capContactModel.setPhone3CountryCode(theContact.getPhone3CountryCode());
	capContactModel.setCompactAddress(theContact.getCompactAddress());
	capContactModel.sePreferredChannele(theContact.getPreferredChannel()); // Preferred Channel is used for 'Particiapnt Type' in ePermits. Yes, the function itself is misspelled, just use it like this.
	capContactModel.setPeople(theContact);
	var birthDate = theContact.getBirthDate();
	if (birthDate != null && birthDate != "") {
		capContactModel.setBirthDate(aa.util.parseDate(birthDate));
	}
	var peopleAttributes = aa.people.getPeopleAttributeByPeople(theContact.getContactSeqNumber(), theContact.getContactType()).getOutput();
	if (peopleAttributes) {
		var newPeopleAttributes = aa.util.newArrayList();
		for ( var i in peopleAttributes) {
			newPeopleAttributes.add(peopleAttributes[i].getPeopleAttributeModel())
		}
		capContactModel.getPeople().setAttributes(newPeopleAttributes)
	}
	capModel.getContactsGroup().add(capContactModel);

}

/**
 * check if the array contains a value
 * @param ary
 * @param value
 * @returns {Boolean} true if exist, false otherwise
 */
function arrayContainsValue(ary, value) {
	if (ary != null) {

		//if not array, convert to array
		if (!Array.isArray(ary)) {
			ary = [ ary ];
		}

		for (t in ary) {
			if (ary[t] == value) {
				return true;
			}
		}//for all types
	}
	return false;
}