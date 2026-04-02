/*------------------------------------------------------------------------------------------------------/
| Program		: CONTACT_ASI_SERVICE.js
|
| Usage			: this script is used to update contact ASI Fields 
| Notes			: service script to be called from Rest API 
| Created by	: Deanna Hoops

/------------------------------------------------------------------------------------------------------*/

function getScriptText(scriptCode) {
	var service = com.accela.aa.emse.dom.service.CachedService.getInstance().getEMSEService();
	try {
		var r = service.getScriptByPK(aa.getServiceProviderCode(), scriptCode, "ADMIN");
		return r.getScriptText() + ""
	} catch (i) {
		return ""
	}
}
var SCRIPT_VERSION = 3.0;

eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS"));

logDebug = function(x) {
	aa.print("DEBUG:" + x)
}
/*===========================================
Title : getContactASI
Purpose : gets the value of a contact asi field from the capContact object
Author: Deanna Hoops	
Functional Area : Contact, ASI
Description : gets the value of a contact asi field from the capContact object
Reviewed By: 
Script Type : (EMSE, EB, Pageflow, Batch): EMSE
General Purpose/Client Specific : General
Client developed for : 
Parameters:
	cContact - capContact object
	asiName - name of ASI field
=========================================== */
function getContactASI(cContact, asiName) {
	try {
		peopleModel = cContact.getPeople();
		peopleTemplate = peopleModel.getTemplate();
		if (peopleTemplate == null) return null;
		var templateGroups = peopleTemplate.getTemplateForms(); //ArrayList
		var gArray = new Array(); 
		if (!(templateGroups == null || templateGroups.size() == 0)) {
			thisGroup = templateGroups.get(0);
			var subGroups = templateGroups.get(0).getSubgroups();
			for (var subGroupIndex = 0; subGroupIndex < subGroups.size(); subGroupIndex++) {
				var subGroup = subGroups.get(subGroupIndex);
				var fArray = new Array();
				var fields = subGroup.getFields();
				for (var fieldIndex = 0; fieldIndex < fields.size(); fieldIndex++) {
					var field = fields.get(fieldIndex);
					fArray[field.getDisplayFieldName()] = field.getDefaultValue();
					if(field.getDisplayFieldName().toString().toUpperCase()==asiName.toString().toUpperCase()) {
						return field.getChecklistComment();
					}
				}
			}
		}
	}
	catch (err) { }
	return null;
}
/*===========================================
Title : editContactASI
Purpose : sets the value of a contact asi field for the capContact object
Author: Deanna Hoops	
Functional Area : Contact, ASI
Description : sets the value of a contact asi field from the capContact object
Reviewed By: 
Script Type : (EMSE, EB, Pageflow, Batch): EMSE
General Purpose/Client Specific : General
Client developed for : 
Parameters:
	cContact - capContact object
	asiName - name of ASI field
	asiValue - value of field
=========================================== */
function editContactASI(cContact, asiName, asiValue) {
	peopleModel = cContact.getPeople();
	peopleTemplate = peopleModel.getTemplate();
	if (peopleTemplate == null) return;
	var templateGroups = peopleTemplate.getTemplateForms(); //ArrayList
	var gArray = new Array(); 
	if (!(templateGroups == null || templateGroups.size() == 0)) {
		thisGroup = templateGroups.get(0);
		var subGroups = templateGroups.get(0).getSubgroups();
		for (var subGroupIndex = 0; subGroupIndex < subGroups.size(); subGroupIndex++) {
			var subGroup = subGroups.get(subGroupIndex);
			var fArray = new Array();
			var fields = subGroup.getFields();
			for (var fieldIndex = 0; fieldIndex < fields.size(); fieldIndex++) {
				var field = fields.get(fieldIndex);
				fArray[field.getDisplayFieldName()] = field.getDefaultValue();
				if(field.getDisplayFieldName().toString().toUpperCase()==asiName.toString().toUpperCase()) {
					field.setDefaultValue(asiValue);
					fields.set(fieldIndex, field);  //set the field in the ArrayList of fields
					subGroup.setFields(fields);	
					subGroups.set(subGroupIndex, subGroup);
					thisGroup.setSubgroups(subGroups);
					templateGroups.set(0, thisGroup);
					peopleTemplate.setTemplateForms(templateGroups);
					peopleModel.setTemplate(peopleTemplate);
					cContact.setPeople(peopleModel);
					editResult = aa.people.editCapContact(cContact.getCapContactModel());
				}
			}
		}
	}
}
try {

	var action = aa.env.getValue("ACTION");
	var altID = aa.env.getValue("ALTID");
	var contactSeqNbr = aa.env.getValue("CONTACTNBR");
	var value = aa.env.getValue("ASIVALUE");
	var name = aa.env.getValue("ASINAME");
	var retValue = "";
	
	var capIdResult = aa.cap.getCapID(altID);
	if (capIdResult.getSuccess()) {
		capId = capIdResult.getOutput();
		capContactResult = aa.people.getCapContactByPK(capId, aa.util.parseLong(contactSeqNbr));
		if (capContactResult.getSuccess()) {
			capContact = capContactResult.getOutput();
			if (action == "GET") {
				retValue = getContactASI(capContact, name);
				
			}
			if (action == "SET") {
				editContactASI(capContact, name, value);
			}
		}
	}
	aa.env.setValue("SUCCESS", true);
	aa.env.setValue("SERVICEADDRID", retValue);
	
} catch (e) {
	aa.env.setValue("SUCCESS", false)
	logDebug("ERROR:" + e)
	aa.env.setValue("ERROR", e + "")
}