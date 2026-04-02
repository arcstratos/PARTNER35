/*
 * Date: 3/21/2019
 * Task-ID: PRJAUT-2019-00027 US #2
 * Author: Yazan Barghouth
 * Event: ACA Page onLoad: ACA_ONLOAD_REINS_RECLASS_POPULATE_LICINFO
 */
var useAppSpecificGroupName = true;
var cap = aa.env.getValue("CapModel");
var capId = cap.getCapID();
var parentId = cap.getParentCapID();
try {
	if (typeof parentId == "undefined" || parentId == null || parentId == "") {
		logDebug('**INFO cap.getParentCapID() was null, using getParentCapIDForReview()')
		parentId = getParentCapIDForReview(capId)
	}
}
catch(e) {
	logDebug("parentId is null")
}

if (parentId) {
	editAppSpecific4ACA("REINSTATEMENT RECLASSIFICATION.License Number", parentId.getCustomID());

	var parentCAPP = aa.cap.getCap(parentId).getOutput();
	editAppSpecific4ACA("REINSTATEMENT RECLASSIFICATION.License Type", parentCAPP.getCapType().getAlias());

	var rB1ExpResult = aa.expiration.getLicensesByCapID(parentId).getOutput();
	if (rB1ExpResult != null && rB1ExpResult.getB1Expiration() != null) {
		var parentExpDate = rB1ExpResult.getExpDate();
		parentExpDate = aa.util.formatDate(new Date(parentExpDate.getEpochMilliseconds()), "MM/dd/YYYY");
		editAppSpecific4ACA("REINSTATEMENT RECLASSIFICATION.License Expiration Date", parentExpDate);
	}
}//parentId

function editAppSpecific4ACA(itemName, itemValue) {
	var i = cap.getAppSpecificInfoGroups().iterator();
	while (i.hasNext()) {
		var group = i.next();
		var fields = group.getFields();
		if (fields != null) {
			var iteFields = fields.iterator();
			while (iteFields.hasNext()) {
				var field = iteFields.next();
				if ((useAppSpecificGroupName && itemName.equals(field.getCheckboxType() + "." + field.getCheckboxDesc())) || itemName.equals(field.getCheckboxDesc())) {
					field.setChecklistComment(itemValue);
				}
			}
		}
	}
}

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