/*------------------------------------------------------------------------------------------------------/
| Program		: WTUA:LICENSES/COSMETOLOGY/COSMETOLOGY SCHOOL BRANCH/RELICENSURE.js
| Event			: Event script
| SMS			: PRJAUT-2019-00023 - Occ Reinstatement Workflow Join US#1,US#2
| Created by	: Asma'a Taijoon
| Created at	: 13/03/2019
/------------------------------------------------------------------------------------------------------*/
if (!publicUser) {
	if (wfTask == "Relicensure Review" && wfStatus == "Relicensure Review Complete") {

		if (isTaskStatus("Background Review", "Completed") || isTaskStatus("Background Review", "Not Applicable")) {
			if (!isTaskActive("Relicensure Review")) {
				updateTask("Inspection Status", "Pending Inspection Assignment", "Updated by Script", "Updated by Script");
			}
		}
	} else if ((wfTask == "Background Review" && wfStatus == "Not Applicable") || (wfTask == "Background Review" && wfStatus == "Completed")) {

		if (isTaskStatus("Relicensure Review", "Relicensure Review Complete")) {
			if (!isTaskActive("Background Review")) {
				updateTask("Inspection Status", "Pending Inspection Assignment", "Updated by Script", "Updated by Script");
			}
		}
	}
}