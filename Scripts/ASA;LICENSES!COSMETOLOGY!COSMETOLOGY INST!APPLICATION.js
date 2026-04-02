/*------------------------------------------------------------------------------------------------------/
| Program       : ASA:LICENSES/COSMETOLOGY/COSMETOLOGY INST/APPLICATION.js
| Event         : event script
| SMS           : PRJAUT-2018-01192 US #13
| Created by    : Asma'a Taijoon
| Created at    : 21/11/2018
/------------------------------------------------------------------------------------------------------*/
if (!publicUser) {
	var recordParent = getParentByCapId(capId);

	if (recordParent != null && recordParent != "") {
		var ASIField = "";
		var ASIField2 = "";
		var cosLtdInstAltId = "";
		var licRecordNumber = recordParent.getCustomID();

		var olduseAppSpecificGroupName = useAppSpecificGroupName;
		useAppSpecificGroupName = true;

		/*
		 * Title  : Cosmetology Limited License Number Population 
		 * Date   : 16/12/2018
		 * Task-ID: PRJAUT-2018-01207 US#1
		 */
		if (appMatch("Licenses/Cosmetology/Cosmetology Ltd Inst/License", recordParent)) {
			ASIField = "COSI RELATED LICENSES.Cos Ltd Inst License";
		} else
		/*
		 * Title : Parent License Number Auto Population 
		 * Date : 12/23/2018 
		 * Task-ID: PRJAUT-2018-01192 US #13
		 */
		if (appMatch("Licenses/Cosmetology/Cosmetologist/License", recordParent)) {
			ASIField = "COSI RELATED LICENSES.Active Cosmetology License";
			var childs = getChildren("Licenses/Cosmetology/Cosmetology Ltd Inst/License", recordParent);
			if (childs && childs.length != 0) {
				var cosLtdInstCapId = childs[0];
				cosLtdInstAltId = cosLtdInstCapId.getCustomID();
				ASIField2 = "COSI RELATED LICENSES.Cos Ltd Inst License";
			}
		}

		editAppSpecific(ASIField, licRecordNumber, capId);
		if (ASIField2 != "")
			editAppSpecific(ASIField2, cosLtdInstAltId, capId);
		useAppSpecificGroupName = olduseAppSpecificGroupName;
	}
}//!publicUser

