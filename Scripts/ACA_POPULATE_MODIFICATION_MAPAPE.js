/*------------------------------------------------------------------------------------------------------/
| Program		: ACA_POPULATE_MODIFICATION_MAPAPE.js
| Event			: Page Flow script
| SMS			: PRJAUT-2019-00014 - MailingAddress/Phone/Email Modification Standalone
| Created by	: Chris Bodolus (copied from Asma'a Taijoon's 'ACA_POPULATE_MODIFICATION_NAME' script')
| Created at	: 20190206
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
 var msgNoLicenseHolderPhysical = "There is an issue with the physical address on the parent license record. Please correct it before submitting this modification.";
 /*------------------------------------------------------------------------------------------------------/
  | Start ACA_POPULATE_MODIFICATION_NAME
  /-----------------------------------------------------------------------------------------------------*/
 try {
	 if (parentCapId != null && parentCapId != "") {
		 var recordContact = getContactByType("License Holder", parentCapId);
 
		 var olduseAppSpecificGroupName = useAppSpecificGroupName;
		 useAppSpecificGroupName = true;
		 
		 if (!recordContact) {
			 logDebug("**WARN no (License Holder). ");
		 } else {
			 var firstName = recordContact.getFirstName();
			 var middleName = recordContact.getMiddleName();
			 var lastName = recordContact.getLastName();
			 var orgName = recordContact.getBusinessName();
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
 
			 if (orgName != null && orgName != "") {
				 var olduseAppSpecificGroupName = useAppSpecificGroupName;
				 useAppSpecificGroupName = true;
				 editAppSpecific4ACA("ENTITY NAME MODIFICATION.Current Organization Name", orgName);
				 useAppSpecificGroupName = olduseAppSpecificGroupName;
			 }
 
 
 
 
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
			 if (matches(recordContact.getPhone2(),null,"","undefined")) {
				 logDebug("**WARN (License Holder) has no Secondary Phone");
			 } else {
				 editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current Secondary Phone", recordContact.getPhone2());
			 }
 
			 // Copy Current Preferred Channel
			 if (recordContact.getPreferredChannel()) {
				 var currPrefChan = aa.bizDomain.getBizDomainByDescription(aa.getServiceProviderCode(),prefChannelStdChoice,String(recordContact.getPreferredChannel()));
				 if (currPrefChan.getSuccess()) {
					 editAppSpecific4ACA("PHONE AND EMAIL MODIFICATION.Current Preferred Channel", currPrefChan.getOutput().getBizdomainValue());
				 }	
			 }
			 
			 var lhAddressM = null;
			 var lhAddressP = null;
			 var lhAddressFound = false;
			 var addressType = "Mailing";
			 
			 // Copy Current Mailing Address
			 var lhContactAddressList = recordContact.getContactAddressList();
			 if (lhContactAddressList.size() > 0)
			 {
				 for (var xx = 0; xx < lhContactAddressList.size(); xx++)
				 {
					 var lhContactAddr = lhContactAddressList.get(xx);
					 var lhAddrType = lhContactAddr.getAddressType();
					 var lhEndDate = lhContactAddr.getExpirationDate();
					 
					 if (lhAddrType && !lhEndDate) {
						 // If it is the right Type, and no End Date
						 if (lhAddrType.toUpperCase().equals("MAILING")) {
							 lhAddressM = lhContactAddr;
						 }
						 else if (lhAddrType.toUpperCase().equals("PHYSICAL")) {
							 lhAddressP = lhContactAddr;
						 }
 
						 if (lhAddressM != null && lhAddressP != null) {
							 break;
						 }
					 }
				 }
				 
				 // No Mailing address in list of addresses on License Holder
				 if ( ! lhAddressM ){
					 logDebug(msgNoLicenseHolderMailing);
				 }
 
				 if ( ! lhAddressP ){
					 logDebug(msgNoLicenseHolderPhysical);
				 }
			 }
			 else
			 {
				 // LH has no associated addresses
				 logDebug(msgNoLicenseHolderAddress);
			 }
			 
			 if (lhAddressM) {
				 // Start formatting the address
				 var formattedAddress = lhAddressM.getAddressLine1();
				 
				 // Only use Address Line 2 if not null
				 if (lhAddressM.getAddressLine2())
					 formattedAddress += " " + lhAddressM.getAddressLine2();
				 
				 // Only use Address Line 3 if not null
				 if (lhAddressM.getAddressLine3())
					 formattedAddress += " " + lhAddressM.getAddressLine3();
 
				 // Concat the remaining fields
				 formattedAddress += " " + lhAddressM.getCity() + ", " + lhAddressM.getState() + ", " + lhAddressM.getZip() + " " + lhAddressM.getCountryCode();
				 
				 editAppSpecific4ACA("MAILING ADDR MODIFICTION.Current Mailing Address", formattedAddress);
			 }
 
			 if (lhAddressP) {
				 // Start formatting the address
				 var formattedAddressP = lhAddressP.getAddressLine1();
				 
				 // Only use Address Line 2 if not null
				 if (lhAddressP.getAddressLine2())
					 formattedAddressP += " " + lhAddressP.getAddressLine2();
				 
				 // Only use Address Line 3 if not null
				 if (lhAddressP.getAddressLine3())
					 formattedAddressP += " " + lhAddressP.getAddressLine3();
 
				 // Concat the remaining fields
				 formattedAddressP += " " + lhAddressP.getCity() + ", " + lhAddressP.getState() + ", " + lhAddressP.getZip() + " " + lhAddressP.getCountryCode();
				 
				 editAppSpecific4ACA("PHYSICAL ADDR MODIFICATION.Current Physical Address", formattedAddressP);
			 }
				 
		 }
		 
		 useAppSpecificGroupName = olduseAppSpecificGroupName;
	 }
 } catch (ex) {
	 aa.env.setValue("ErrorCode", "-1");
	 aa.env.setValue("ErrorMessage", ex.message);
 }
 /*------------------------------------------------------------------------------------------------------/
  | End ACA_POPULATE_MODIFICATION_NAME
  /-----------------------------------------------------------------------------------------------------*/