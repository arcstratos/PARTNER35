/*------------------------------------------------------------------------------------------------------/
| Program		: ASA:LICENSES/COSMETOLOGY/ELECTROLOGY INST/APPLICATION.js
| Event			: event script
| SMS			: PRJAUT-2018-01192 US #8
| Created by	: Asma'a Taijoon
| Created at	: 21/11/2018
/------------------------------------------------------------------------------------------------------*/
if (!publicUser) {
	var recordParent = getParentByCapId(capId);

	if (recordParent != null && recordParent != "") {
		var ASIField = "";
		var ASIField2 = "";
		var elecLtdInstAltId = "";
		var licRecordNumber = recordParent.getCustomID();
		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;

		/*
		 * Title  : Cosmetology Limited License Number Population 
		 * Date   : 16/12/2018
		 * Task-ID: PRJAUT-2018-01207 US#3
		 */
		if (appMatch("Licenses/Cosmetology/Electrology Ltd Inst/License", recordParent)) {
			ASIField = "ELECI RELATED LICENSES.Elec Ltd Inst License";
		} else
		/*
		 * Title : Parent License Number Auto Population 
		 * Date : 12/23/2018 
		 * Task-ID: PRJAUT-2018-01192 US #16
		 */
		if (appMatch("Licenses/Cosmetology/Electrologist/License", recordParent)) {
			ASIField = "ELECI RELATED LICENSES.Active Electrologist License";
			var childs = getChildren("Licenses/Cosmetology/Electrology Ltd Inst/License", recordParent);
			if (childs && childs.length != 0) {
				var elecLtdInstCapId = childs[0];
				elecLtdInstAltId = elecLtdInstCapId.getCustomID();
				ASIField2 = "ELECI RELATED LICENSES.Elec Ltd Inst License";
			}
		}

		editAppSpecific(ASIField, licRecordNumber, capId);
		if (ASIField2 != "")
			editAppSpecific(ASIField2, elecLtdInstAltId, capId);
		useAppSpecificGroupName = olduseAppSpecificGroupName;
	}

}//!publicUser

