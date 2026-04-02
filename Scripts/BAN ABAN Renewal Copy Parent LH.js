/*---------------------------------------------------------------------------------------------------------/
| Program		         : BAN ABAN Renewal Copy Parent LH.js
| Event                  : Expression script
| SMS                    : PRJAUT-2019-00014 - Phone Email and Mailing Address Modification on Renewal/Relicensure
| Created by             : Chris Bodolus
| Created at	         : 20190201
/----------------------------------------------------------------------------------------------------------*/
var aa = expression.getScriptRoot();

var contactType = "License Holder";
var addressType = "Mailing";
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

var servProvCode = expression.getValue("$$servProvCode$$").value;
var intakeForm = expression.getValue("ASI::FORM");

var parentCapID1 = expression.getValue("$$parentCapID1$$");
var parentCapID2 = expression.getValue("$$parentCapID2$$");
var parentCapID3 = expression.getValue("$$parentCapID3$$");

var currMailAddr = expression.getValue("ASI::MAILING ADDR MODIFICTION::Current Mailing Address");
var currEMail = expression.getValue("ASI::PHONE AND EMAIL MODIFICATION::Current E-mail");
var currPriPhone = expression.getValue("ASI::PHONE AND EMAIL MODIFICATION::Current Primary Phone");
var currSecPhone = expression.getValue("ASI::PHONE AND EMAIL MODIFICATION::Current Secondary Phone");
var currPrefChan = expression.getValue("ASI::PHONE AND EMAIL MODIFICATION::Current Preferred Channel");

var licenseHolder = null;
var foundLicenseHolder = false;

var lhAddress = null;
var lhAddressFound = false;

var blockFormSubmit = false;

// Get the License Holder information from parent record
var capModelResult = aa.cap.getCapIDModel(parentCapID1.getValue(),parentCapID2.getValue(),parentCapID3.getValue());
if (capModelResult.getSuccess())
{
	var capModel = capModelResult.getOutput();
	var peopleResult = aa.people.getCapContactByCapID(capModel);
	if (peopleResult.getSuccess())
	{
		var people = peopleResult.getOutput();
		if (people && people.length > 0)
		{
			for (var yy in people)
			{
				if (people[yy].getPeople().contactType.toUpperCase().equals(contactType.toUpperCase()))
				{
					licenseHolder = people[yy].getPeople();
					foundLicenseHolder = true;
					break;
				}
			}
			
			// No License Holder in Contacts
			if ( ! foundLicenseHolder )
			{
				blockFormSubmit = true;
				intakeForm.message = msgNoParentLicenseHolder;
				expression.setReturn(intakeForm);
			}
		}
		else
		{
			// No people on the record
			blockFormSubmit = true;
			intakeForm.message = msgNoParentContacts;
			expression.setReturn(intakeForm);
		}
	}
	else
	{
		// Unable to get contacts on parent
		blockFormSubmit = true;
		intakeForm.message = msgNoParentContacts;
		expression.setReturn(intakeForm);
	}
}
else
{
	// Unable to find Parent ID
	blockFormSubmit = true;
	intakeForm.message = msgNoParentID;
	expression.setReturn(intakeForm);
}

if (foundLicenseHolder && licenseHolder != null)
{
	// Copy Current Email
	currEMail.value=String(licenseHolder.getEmail());
	expression.setReturn(currEMail);

	// Copy Current Primary Phone
	var origCurrPriPhone = String(licenseHolder.getPhone1()).split('');
	if (origCurrPriPhone.length >= 10)
	{
		var formatcurrPriPhone = "("+origCurrPriPhone[0]+origCurrPriPhone[1]+origCurrPriPhone[2]+") "+origCurrPriPhone[3]+origCurrPriPhone[4]+origCurrPriPhone[5]+"-"+origCurrPriPhone[6]+origCurrPriPhone[7]+origCurrPriPhone[8]+origCurrPriPhone[9];
		if (licenseHolder.getFax())
			formatcurrPriPhone+=", "+String(licenseHolder.getFax());
		
		currPriPhone.value=formatcurrPriPhone;
		expression.setReturn(currPriPhone);
	}
	else
	{
		blockFormSubmit = true;
		intakeForm.message = msgParentLicenseHolderBadPhone;
		expression.setReturn(intakeForm);
	}

	// Copy Current Secondary Phone
	var origCurrSecPhone = String(licenseHolder.getPhone2()).split('');
	if (origCurrSecPhone.length >= 10)
	{
		var formatcurrSecPhone = "("+origCurrSecPhone[0]+origCurrSecPhone[1]+origCurrSecPhone[2]+") "+origCurrSecPhone[3]+origCurrSecPhone[4]+origCurrSecPhone[5]+"-"+origCurrSecPhone[6]+origCurrSecPhone[7]+origCurrSecPhone[8]+origCurrSecPhone[9];
		if (licenseHolder.getPhone3())
			formatcurrSecPhone+=", "+String(licenseHolder.getPhone3());
		
		currSecPhone.value=formatcurrSecPhone;
		expression.setReturn(currSecPhone);
	}
	else
	{
		blockFormSubmit = true;
		intakeForm.message = msgParentLicenseHolderBadPhone;
		expression.setReturn(intakeForm);
	}

	// Copy Current Preferred Channel
	if (licenseHolder.getPreferredChannel())
	{
		currPrefChan.value=aa.bizDomain.getBizDomainByDescription(servProvCode,prefChannelStdChoice,String(licenseHolder.getPreferredChannel())).getOutput().getBizdomainValue();
		expression.setReturn(currPrefChan);
	}
	
	// Copy Current Mailing Address
	var lhContactAddressList = licenseHolder.getContactAddressList();
	if (lhContactAddressList.size() > 0)
	{
		for (var xx = 0; xx < lhContactAddressList.size(); xx++)
		{
			var lhContactAddr = lhContactAddressList.get(xx);
			var lhAddrType = lhContactAddr.getAddressType();
			var lhEndDate = lhContactAddr.getExpirationDate();
			
			if (lhAddrType)
			{
				// If it is the right Type, and no End Date
				if (lhAddrType.toUpperCase().equals(addressType.toUpperCase()) && ! lhEndDate)
				{
					lhAddress = lhContactAddr;
					lhAddressFound = true;
					break;
				}
			}
		}
		
		// No Mailing address in list of addresses on License Holder
		if ( ! lhAddressFound )
		{
			blockFormSubmit = true;
			intakeForm.message = msgNoLicenseHolderMailing;
			expression.setReturn(intakeForm);
		}
	}
	else
	{
		// LH has no associated addresses
		blockFormSubmit = true;
		intakeForm.message = msgNoLicenseHolderAddress;
		expression.setReturn(intakeForm);
	}
	
	if (lhAddressFound && lhAddress)
	{
		// Start formatting the address
		var formattedAddress = lhAddress.getAddressLine1();
		
		// Only use Address Line 2 if not null
		if (lhAddress.getAddressLine2())
			formattedAddress += " " + lhAddress.getAddressLine2();
		
		// Only use Address Line 3 if not null
		if (lhAddress.getAddressLine3())
			formattedAddress += " " + lhAddress.getAddressLine3();

		// Concat the remaining fields
		formattedAddress += " " + lhAddress.getCity() + " " + lhAddress.getState() + " " + lhAddress.getZip() + " " + lhAddress.getCountryCode();
		
		currMailAddr.value=String(formattedAddress);
		expression.setReturn(currMailAddr);
	}
}

if (blockFormSubmit)
{
	// Block submit
	intakeForm.blockSubmit = true;
	expression.setReturn(intakeForm);
}
