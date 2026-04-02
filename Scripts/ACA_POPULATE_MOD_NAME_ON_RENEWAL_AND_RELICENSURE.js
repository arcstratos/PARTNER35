/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_POPULATE_MOD_NAME_ON_RENEWAL_AND_RELICENSURE.js
| Event			: Page Flow script
| SMS			: PRJAUT-2019-00009 - Name Modification on Renewal and Relicensure US#1 + US#4
| Created by	: Asma'a Taijoon
| Created at	: 05/02/2019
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
var capId = cap.getCapID();
appTypeResult = cap.getCapType();
appTypeAlias = appTypeResult.getAlias();
appTypeString = appTypeResult.toString();
appTypeArray = appTypeString.split("/");
var parentCapId = cap.getParentCapID();
try {
	if (typeof parentCapId == "undefined" || parentCapId == null || parentCapId == "") {
		logDebug('**INFO using aa.env.getValue("ParentCapID")')
		parentCapId = getParentCapIDForReview(capId)
	}
}
catch(e) {
	logDebug("parentCapId is null")
}
/*------------------------------------------------------------------------------------------------------/
 | Start ACA_POPULATE_MOD_NAME_ON_RENEWAL_AND_RELICENSURE
 /-----------------------------------------------------------------------------------------------------*/
try {
	if (parentCapId != null && parentCapId != "") {
		var recordContact = getContactByType("License Holder", parentCapId);

		if (!recordContact) { //} || recordContact.getEmail() == null || recordContact.getEmail() == "") {
			logDebug("**WARN no (License Holder) or (License Holder) has no email. ");
		} else {
			var firstName = recordContact.getFirstName();
			var middleName = recordContact.getMiddleName();
			var lastName = recordContact.getLastName();
			if (middleName == "" || middleName == null) {
				middleName = "";
			}

			if (firstName != null && lastName != null) {
				var fullName = firstName + " " + middleName + " " + lastName;
				var olduseAppSpecificGroupName = useAppSpecificGroupName;
				useAppSpecificGroupName = true;
				editAppSpecific4ACA("NAME MODIFICATION.Current Name", fullName);
				useAppSpecificGroupName = olduseAppSpecificGroupName;
			} else {
				logDebug("first name Or middle name Or last name Null Or Empty");
			}

			// Start of Logic added by Byrne Software for PRJAUT-2019-00011
			var prefChannelStdChoice = "Preferred Channel";

			var errMsg1 = "This record MUST be cloned off the parent license record.";
			var errMsg2 = "There is an issue with the contact on the parent license record. Please correct it before submitting this modification.";
			var errMsg3 = "There is an issue with the mailing address on the parent license record. Please correct it before submitting this modification.";

			var msgNoParentID = errMsg1;

			var msgNoParentContacts = errMsg2;
			var msgNoParentLicenseHolder = errMsg2;
			var msgParentLicenseHolderBadPhone = errMsg2;

			var msgNoLicenseHolderAddress = errMsg3;
			var msgNoLicenseHolderMailing = errMsg3;

			var olduseAppSpecificGroupName = useAppSpecificGroupName;
			useAppSpecificGroupName = true;

			// Copy Current Email
			if (recordContact.getEmail() == null || recordContact.getEmail() == "") {
				logDebug("**WARN (License Holder) has no email.");
			} else {
				var currEMail = recordContact.getEmail();
				editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current E-mail", currEMail);
			}

			// Copy Current Primary Phone
			if (!recordContact.getPhone1()) {
				logDebug("**WARN (License Holder) has no Primary Phone");
			} else {
				editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current Primary Phone", recordContact.getPhone1());
			}

			// Copy Current Secondary Phone
			if (matches(recordContact.getPhone2(), null, "", "undefined")) {
				logDebug("**WARN (License Holder) has no Secondary Phone");
			} else {
					editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current Secondary Phone", recordContact.getPhone2());
			}

			// Copy Current Preferred Channel
			if (recordContact.getPreferredChannel()) {
				var currPrefChan = aa.bizDomain.getBizDomainByDescription(aa.getServiceProviderCode(), prefChannelStdChoice, String(recordContact.getPreferredChannel()))
						.getOutput().getBizdomainValue();
				editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current Preferred Channel", currPrefChan);
			}

			var lhAddress = null;
			var lhAddressFound = false;
			var addressType = "Mailing";

			// Copy Current Mailing Address
			var lhContactAddressList = recordContact.getContactAddressList();
			if (lhContactAddressList && lhContactAddressList.size() > 0) {
				for (var xx = 0; xx < lhContactAddressList.size(); xx++) {
					var lhContactAddr = lhContactAddressList.get(xx);
					var lhAddrType = lhContactAddr.getAddressType();
					var lhEndDate = lhContactAddr.getExpirationDate();

					if (lhAddrType) {
						// If it is the right Type, and no End Date
						if (lhAddrType.toUpperCase().equals(addressType.toUpperCase()) && !lhEndDate) {
							lhAddress = lhContactAddr;
							lhAddressFound = true;
							break;
						}
					}
				}

				// No Mailing address in list of addresses on License Holder
				if (!lhAddressFound) {
					logDebug(msgNoLicenseHolderMailing);
				}
			} else {
				// LH has no associated addresses
				logDebug(msgNoLicenseHolderAddress);
			}

			if (lhAddressFound && lhAddress) {
				// Start formatting the address
				var formattedAddress = lhAddress.getAddressLine1();

				// Only use Address Line 2 if not null
				if (lhAddress.getAddressLine2())
					formattedAddress += " " + lhAddress.getAddressLine2();

				// Only use Address Line 3 if not null
				if (lhAddress.getAddressLine3())
					formattedAddress += " " + lhAddress.getAddressLine3();

				// Concat the remaining fields
				formattedAddress += " " + lhAddress.getCity() + ", " + lhAddress.getState() + ", " + lhAddress.getZip() + " " + lhAddress.getCountryCode();

				editAppSpecific4ACA("MAILING ADDR MODIFICTION.Current Mailing Address", formattedAddress);
			}

			useAppSpecificGroupName = olduseAppSpecificGroupName;
			// End of logic added by Byrne Software for PRJAUT-2019-00011
		}

	}
} catch (ex) {
	aa.env.setValue("ErrorCode", "-1");
	aa.env.setValue("ErrorMessage", ex.message);
}
/*------------------------------------------------------------------------------------------------------/
 | End ACA_POPULATE_MOD_NAME_ON_RENEWAL_AND_RELICENSURE
 /-----------------------------------------------------------------------------------------------------*/

 function getParentCapIDForReview(capid) {
  if (capid == null || aa.util.instanceOfString(capid)) {
   return null;
  }
  //1. Get parent license for review
  var result = aa.cap.getProjectByChildCapID(capid, "Renewal", null);
     if(result.getSuccess())
  {
   projectScriptModels = result.getOutput();
   if (projectScriptModels == null || projectScriptModels.length == 0)
   {
    logDebug("ERROR: Failed to get parent CAP with CAPID(" + capid + ") for review");
    return null;
   }
   //2. return parent CAPID.
   projectScriptModel = projectScriptModels[0];
   return projectScriptModel.getProjectID();
  }
     else
     {
       logDebug("ERROR: Failed to get parent CAP by child CAP(" + capid + ") for review: " + result.getErrorMessage());
       return null;
     }
 }
