/* PHRM_STORE_A_ONCHANGE_PHARMACIST_LICENSE_NUMBER */
var aa = expression.getScriptRoot();
var GLOBAL_EVAL = eval;

var pharmacistLicenseNumber = expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist License Number");
var pharmacistStatus = expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist Status");
var pharmacistName = expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist Name");
var form = expression.getValue("ASI::FORM");

if(pharmacistLicenseNumber.value == "" || pharmacistLicenseNumber.value == null){
    pharmacistName.value = "";
    expression.setReturn(pharmacistName);
}

/**
 * main function
 *
 */

/**
| SMS           : PRJAUT-2018-01295 - Pharmacy PIC Validation #1 #2 and #3
| Created at    : 15/01/2019  **/
if (pharmacistStatus.value == "Pharmacist holds an ACTIVE license in Michigan.") {
    var isValid = false;
    var isExists = false;
    var licenseNumber = pharmacistLicenseNumber.value;
    var lnCapId = aa.cap.getCapID(licenseNumber);
    //Validate capid
    if (lnCapId.getSuccess()) {
        isExists = true;
        lnCapId = lnCapId.getOutput();
        lnCap = aa.cap.getCap(lnCapId).getOutput();
    		lnCapSt = ""+lnCap.getCapStatus();
        var wfActiveTasks = getCurrentWorkflowTasks(lnCapId);
        //Validate WFS

        if (lnCap.getCapType() == "Licenses/Pharmacy/Pharmacist/License" && (lnCapSt.indexOf("Active") == 0)) {
  				isValid = true;
  				//Validate the contact
  				var contact = getContactsByType(lnCapId, "License Holder");
  				if (contact) {
            thisName = ""+contact.getFullName()
  					if (thisName == "" || thisName == "null") {
  						thisName = contact.getFirstName() + " " + contact.getLastName()
  					}

            pharmacistName.readOnly=false;
            expression.setReturn(pharmacistName);
  					pharmacistName.value = thisName
            pharmacistName.readOnly=true;
  					expression.setReturn(pharmacistName);
  				}

  				pharmacistLicenseNumber.message = "";
  				expression.setReturn(pharmacistLicenseNumber);
  			}

        if (!isValid) {
            pharmacistName.value = "";
            expression.setReturn(pharmacistName);
            showError(pharmacistLicenseNumber, "The license number entered is not an active Michigan Pharmacist license.");
        }
    } else {
        isExists = false;
    }


    if (!isExists) {
        pharmacistName.value = "";
        expression.setReturn(pharmacistName);
        if (licenseNumber != null && licenseNumber != "") {
          showError(pharmacistLicenseNumber, "The license number entered is not an active Michigan Pharmacist license.");
        }
        else {
          showError(null, "The license number entered is not an active Michigan Pharmacist license.");
        }
    }

}



function showError(obj, msg) {
    form.message = msg;
    form.blockSubmit = true;
    expression.setReturn(form);
    if (obj != null) {
        obj.message = msg;
        expression.setReturn(obj);
    }

}

function getCurrentWorkflowTasks(capId) {
    var ret = [];
    var r = aa.workflow.getTasks(capId);
    if (!r.getSuccess()) {
        throw "**ERROR: Failed to get workflow object: " + r.getErrorMessage();
    }
    var s = r.getOutput();

    for (i in s) {
        var wfTask = s[i];
        var stepNumber = wfTask.getStepNumber();

        if (wfTask.getActiveFlag().equals("Y")) {
            ret.push(wfTask);

        }
    }
    return ret;
}

function getContactsByType(pCapId, type) {
    var capContactArray = new Array();
    var capContactResult = aa.people.getCapContactByCapID(pCapId);
    if (capContactResult.getSuccess()) {
        capContactArray = capContactResult.getOutput();

        for ( var index in capContactArray) {
            var contact = capContactArray[index].getCapContactModel();
            var contactType = contact.getContactType();
            var peopleObj = contact.getPeople();
            if (contactType == type) {
                return peopleObj;
            }

        }
    }
    return false;
}
