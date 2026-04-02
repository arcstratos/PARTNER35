/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_VALIDATE_OPERATIONS_MANAGER_CONTACT.js
| Event			: Page Flow script
| SMS			: PRJAUT-2018-01294 - Pharmacy Profession Legal Structure Owner Table Validation
| Created by	: Asma'a Taijoon
| Created at	: 08/01/2019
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
 | Start ACA_VALIDATE_OPERATIONS_MANAGER_CONTACT
 /-----------------------------------------------------------------------------------------------------*/

var opManagerContatcCount = 0
var ownerOrganizationCount = 0;
var ownerIndividualCount = 0;

var legalBusinessStructureVal = "";
var contactObjArray = getContactsFromSession4ACA();

if (contactObjArray.length != 0 && contactObjArray != null) {

	for ( var contact in contactObjArray) {

		if (contactObjArray[contact]["contactType"] + "" == "Company Information") {
			var templateForms = contactObjArray[contact]["peopleModel"].getTemplate().getTemplateForms();
			for (var form = 0; form < templateForms.size(); form++) {
				var subGroups = templateForms.get(form).getSubgroups();
				for (var subgroup = 0; subgroup < subGroups.size(); subgroup++) {
					var fields = subGroups.get(subgroup).getFields();
					for (var field = 0; field < fields.size(); field++) {
						var contactField = fields.get(field);
						var fieldDesc = contactField.getDisplayFieldName();
						if (fieldDesc == "Legal Business Structure") {
							legalBusinessStructureVal = contactField.getChecklistComment();
						}
					}
				}
			}
		}

		if (contactObjArray[contact]["contactType"] + "" == "Operations Manager") {
			opManagerContatcCount++;
		} else if (contactObjArray[contact]["contactType"] + "" == "Owner - Organization") {
			ownerOrganizationCount++;
		} else if (contactObjArray[contact]["contactType"] + "" == "Owner - Individual") {
			ownerIndividualCount++;
		}
	}
	var sumOwnerCount = +ownerIndividualCount + +ownerOrganizationCount;

	if (legalBusinessStructureVal == "Corporation - Private with fewer than 75 licenses" && opManagerContatcCount == 0) {
		aa.env.setValue("ErrorCode", "-1");
		aa.env.setValue("ErrorMessage", "Private Corporations with fewer than 75 licenses require at least 1 Operations Manager added to the list.");
	} else if (legalBusinessStructureVal == "Sole Proprietorship" && ownerIndividualCount == 0) {
		aa.env.setValue("ErrorCode", "-1");
		aa.env.setValue("ErrorMessage", "Sole Proprietorships require at least 1 Owner - Individual added to the list.");
	} else if (legalBusinessStructureVal == "Partnership" && (opManagerContatcCount == 0 || sumOwnerCount < 2)) {
		aa.env.setValue("ErrorCode", "-1");
		aa.env.setValue("ErrorMessage", "Partnerships require at least 1 Operations Manager, and 2 Owners added to the list.");
	}
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_VALIDATE_OPERATIONS_MANAGER_CONTACT
 /-----------------------------------------------------------------------------------------------------*/
function getContactsFromSession4ACA() {
	var e = capId;
	var r = null;

	if (String(cap.getClass()).indexOf("CapScriptModel") != -1) {
		r = cap.getCapModel().getContactsGroup();
	} else {
		r = cap.getContactsGroup();
	}
	if (r == null)
		return false;

	var contactsArray = new Array;

	if (r.size() > 0) {
		for (var cc = 0; cc < r.size(); cc++) {
			var contact = new Array;
			contact["lastName"] = r.get(cc).getPeople().lastName;
			contact["firstName"] = r.get(cc).getPeople().firstName;
			contact["middleName"] = r.get(cc).getPeople().middleName;
			contact["businessName"] = r.get(cc).getPeople().businessName;
			contact["contactSeqNumber"] = r.get(cc).getPeople().contactSeqNumber;
			contact["contactType"] = r.get(cc).getPeople().contactType;
			contact["relation"] = r.get(cc).getPeople().relation;
			contact["phone1"] = r.get(cc).getPeople().phone1;
			contact["phone2"] = r.get(cc).getPeople().phone2;
			contact["email"] = r.get(cc).getPeople().email;
			contact["addressLine1"] = r.get(cc).getPeople().getCompactAddress().getAddressLine1();
			contact["addressLine2"] = r.get(cc).getPeople().getCompactAddress().getAddressLine2();
			contact["city"] = r.get(cc).getPeople().getCompactAddress().getCity();
			contact["state"] = r.get(cc).getPeople().getCompactAddress().getState();
			contact["zip"] = r.get(cc).getPeople().getCompactAddress().getZip();
			contact["fax"] = r.get(cc).getPeople().getFax();
			contact["country"] = r.get(cc).getPeople().getCountryCode();
			contact["fullName"] = r.get(cc).getPeople().getFullName();
			contact["peopleModel"] = r.get(cc).getPeople();

			var atts = new Array;
			var o = r.get(cc).getPeople().getAttributes();
			if (o)
				atts = o.toArray()
			for (att in atts)
				contact[atts[att].attributeName] = atts[att].attributeValue;

			contactsArray.push(contact);
		}

		return contactsArray
	}
	return false;
}