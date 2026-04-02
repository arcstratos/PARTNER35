/*------------------------------------------------------------------------------------------------------/
| Program : ACA_POPULATE_PARENT_LICENSE_INFO.js
| Purpose : Populate Parent License Number and License Holder Contact Mailing Address info into Child record 
| Client  : State Of Michigan
| Notes   :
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
var parentId = cap.getParentCapID();

try {
	if (typeof parentId == "undefined" || parentId == null || parentId == "") {
		parentId = aa.cap.getProjectByChildCapID(capId, "Amendment", "").getOutput();
		logDebug("parentId = " + parentId)
	}
}
catch(e) {
	logDebug("parentCapId is null")
}


/*------------------------------------------------------------------------------------------------------/
| Start Parent License info Auto Population
/-----------------------------------------------------------------------------------------------------*/
try {
	if (parentId != null && parentId != "") {
		// Copy Parent Custom ID to ASI field on Child record
		olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;
		//logDebug("LICENSE REPRINT.License Number = " + parentId.getCustomID())
		editAppSpecific4ACA("LICENSE REPRINT.License Number:",parentId.getCustomID());
	    editAppSpecific4ACA("LICENSE REPRINT.License Number",parentId.getCustomID());
	    useAppSpecificGroupName = olduseAppSpecificGroupName;
	    
	 // get the license holder contact from Parent , then copy it to child
		var licenseHolderContact = getContactObj(parentId, "License Holder");
		if (!licenseHolderContact) {
			logDebug("**WARN no (License Holder) for record: " + parentId.getCustomID());
		} else {
			// Copy Parent License Holder Name to Child ASI Name field
			olduseAppSpecificGroupName = useAppSpecificGroupName;
			useAppSpecificGroupName = true;
			var contactName = "";
			var contactType = licenseHolderContact.people.getContactTypeFlag();
			if (contactType && contactType.toUpperCase() == "ORGANIZATION") {
				contactName = licenseHolderContact.people.getBusinessName();
			} else {
				contactName = licenseHolderContact.people.getFirstName() + " " + licenseHolderContact.people.getLastName();
			}
			//logDebug("LICENSE REPRINT.Name = " + contactName);
			editAppSpecific4ACA("LICENSE REPRINT.Name:",contactName);
			editAppSpecific4ACA("LICENSE REPRINT.Name",contactName);
			useAppSpecificGroupName = olduseAppSpecificGroupName;
			
	    	var LHAddress=getLHMailingAddress(licenseHolderContact);
			if (LHAddress){
				// Copy Parent License Holder Mailing Address to Child ASI Address field 
				olduseAppSpecificGroupName = useAppSpecificGroupName;
			    useAppSpecificGroupName = true;
				//logDebug("LICENSE REPRINT.Address = " + LHAddress);
				editAppSpecific4ACA("LICENSE REPRINT.Address:", LHAddress);
				editAppSpecific4ACA("LICENSE REPRINT.Address", LHAddress);
				useAppSpecificGroupName = olduseAppSpecificGroupName;	
			}
			
		}
	
	
	}
} catch (err) {
	handleError(err, "Page Flow Script");
}

/*------------------------------------------------------------------------------------------------------/
| End Parent License info Auto Population
/-----------------------------------------------------------------------------------------------------*/

//===================================================Internal Functions Begin========================================================
function getLHMailingAddress(licenseHolderContact){
	var addressType = "Mailing";
	var conAdd = null;

    //No addresses were primary, loop and compare effective start dates
    //If any address has an end date, it will not be used.
    //If all address have an end date, there will be no return.
    for (var i in licenseHolderContact.addresses) {
        var addr = licenseHolderContact.addresses[i];    
        var thisStartDate = addr.getContactAddressModel().effectiveDate;
        var thisEndDate  = addr.getContactAddressModel().expirationDate;
            
        //Must be Mailing to eval
        if(!addressType.equals(addr.getAddressType())) continue; 
        
        //If Primary, use by default. Assumes only one primary address
        if(addr.getContactAddressModel().primary == "Y" && addressType.equals(addr.getAddressType())) {
            conAdd = addr;
            break;
        }
        
        //First one without an enddate, set as the default return 
        if(!conAdd && !thisEndDate) {
            conAdd = addr;
            continue;
        } 
        //Subsequent runs, compare start dates/end dates
        if(conAdd) {
            var retAddrStart = conAdd.getContactAddressModel().effectiveDate;
            var retAddrEnd = conAdd.getContactAddressModel().expirationDate;         

            //Both addr have start dates and no end date, switch to whichever has more recent start date
            if (retAddrStart && thisStartDate && !thisEndDate) {
                //convertDate not working with class java.sql.Timestamp, build manually
                var retDD = new Date(retAddrStart.getMonth() + "/" + retAddrStart.getDate() + "/" + (1900 + retAddrStart.getYear()));
                var thisDD = new Date(thisStartDate.getMonth() + "/" + thisStartDate.getDate() + "/" + (1900 + thisStartDate.getYear()));
                
                if((thisDD.getTime() - retDD.getTime()) > 0) {
                    conAdd = addr;
                }
            //If this address has a start date/no end, but current returning one does not have start
            } else if (!retAddrStart && thisStartDate && !thisEndDate) {
                conAdd = addr;                    
            }
        }
    }

	if (conAdd) {
        logDebug("Using Address " + conAdd.getContactAddressModel().getContactAddressPK().addressID);
        //Format the address for ACA text area field
		var address1 = conAdd.getAddressLine1();
		var address2 = conAdd.getAddressLine2();
		var address3 = conAdd.getAddressLine3();
		var city = conAdd.getCity();
		var state = conAdd.getState();
		var zip = conAdd.getZip();
		var country = conAdd.getCountryCode();
		var newAddressFormat = address1 + "\n" + (address2 == null ? "" : address2 + "\n") + (address3 == null ? "" : address3 + "\n") + city + ", " + state + ", " + zip + "\n"
				+ country;
		return newAddressFormat;
	} else {
        aa.print("**WARNING No contact address could be returned from " + licenseHolderContact);
    }
	return null;
}

//===================================================Internal Functions End========================================================

if (debug.indexOf("**ERROR") > 0) {
	aa.env.setValue("ErrorCode", "1");
	aa.env.setValue("ErrorMessage", debug);
} else {
	if (cancel) {
		aa.env.setValue("ErrorCode", "-2");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	} else {
		aa.env.setValue("ErrorCode", "0");
		if (showMessage)
			aa.env.setValue("ErrorMessage", message);
		if (showDebug)
			aa.env.setValue("ErrorMessage", debug);
	}
}
