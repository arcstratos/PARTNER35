/*------------------------------------------------------------------------------------------------------/
| Program		: ASIUA:LICENSES/COSMETOLOGY/COSMETOLOGY EST LTD/LICENSE.js
| Event			: Event script
| SMS			: PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #2
| Created by	: Asma'a Taijoon
| Created at	: 25/11/2018
/------------------------------------------------------------------------------------------------------*/
try {

	var lpType = "Cosmetology Establishment Limited";
	addASITfromLicRecToLP(capId, lpType);

} catch (ex) {
	logDebug("** ERROR : An error occured : " + ex.message + " at line " + ex.lineNumber)
}