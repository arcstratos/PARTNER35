/*------------------------------------------------------------------------------------------------------/
| Program		: ASA:LICENSES/COSMETOLOGY/NAT HAIR CULTIVATION LTD INST/APPLICATION.js
| Event			: event script
| SMS			: PRJAUT-2018-01192 US #11
| Created by	: Asma'a Taijoon
| Created at	: 21/11/2018
/------------------------------------------------------------------------------------------------------*/
if (!publicUser) {
	var recordParent = getParentByCapId(capId);

	if (recordParent != null && recordParent != "") {
		var ASIField = "";
		var licRecordNumber = recordParent.getCustomID();

		ASIField = "ACTIVE NHC LICENSE.Active Natural Hair Culturist License";
		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;

		editAppSpecific(ASIField, licRecordNumber, capId);
		useAppSpecificGroupName = olduseAppSpecificGroupName;
	}
}//!publicUser

