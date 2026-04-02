/*------------------------------------------------------------------------------------------------------/
| Program		: ASA:LICENSES/COSMETOLOGY/COSMETOLOGY EST LTD/SPECIALTY APPLICATION.js
| Event			: event script
| SMS           : PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #5
| Created by	: Asma'a Taijoon
| Created at	: 28/11/2018
/------------------------------------------------------------------------------------------------------*/
if (!publicUser) {
	var recordParent = getParentByCapId(capId);

	if (recordParent != null && recordParent != "") {
		translateAsitFromParentToAsiCheck(capId, recordParent);

	}
}

/**
 * This method translate ASIT From Parent to checked ASI 
 * 
 * @param capId
 * @param parentCapId
 */
function translateAsitFromParentToAsiCheck(capId, parentCapId) {

	var tableName = "COS SERVICES RENDERED";

	//load ASI table
	var asitArray = loadASITable(tableName, parentCapId);

	if (asitArray != null && asitArray.length != "undefined" && asitArray.length != 0) {
		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;

		for (i in asitArray) {
			var status = asitArray[i]["Status"].fieldValue;

			if (status == "Active") {
				var servicesRendered = asitArray[i]["Services Rendered"].fieldValue;
				editAppSpecific("COS SERVICES RENDERED CHECKBOX." + servicesRendered, "CHECKED");
			}
		}

		useAppSpecificGroupName = olduseAppSpecificGroupName;
	}
}