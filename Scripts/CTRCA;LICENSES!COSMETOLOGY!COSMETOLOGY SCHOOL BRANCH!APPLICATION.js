/*------------------------------------------------------------------------------------------------------/
| Program		: CTRCA:LICENSES/COSMETOLOGY/COSMETOLOGY SCHOOL BRANCH/APPLICATION.js
| Event			: event script
| SMS			: PRJAUT-2018-01206 - Occupational Business Background Review US#1
| Created by	: Asma'a Taijoon
| Created at	: 29/10/2018
/------------------------------------------------------------------------------------------------------*/
closeTask("Background Review", "Not Applicable", "closed by script", "closed by script");

try {
  copyLicensedProf(parentCapId, capId)
}
catch(err) {
  logDebug("Error copying Licensed Professional: " + err.message)
}
