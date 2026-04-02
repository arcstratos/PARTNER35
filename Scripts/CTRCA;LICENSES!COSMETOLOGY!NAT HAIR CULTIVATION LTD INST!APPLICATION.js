/*------------------------------------------------------------------------------------------------------/
| Program		: CTRCA:LICENSES/COSMETOLOGY/NAT HAIR CULTIVATION LTD INST/APPLICATION.js
| Event			: event script
| SMS			: PRJAUT-2018-01210 - Cosmetology / Barbers Student Instructor,
                  Ltd Instructor, and Instructor Application Background Review Automation US #1 & US #2
| Created by	: Asma'a Taijoon
| Created at	: 12/12/2018
/------------------------------------------------------------------------------------------------------*/
var olduseAppSpecificGroupName = useAppSpecificGroupName;
useAppSpecificGroupName = true;
var goodMoralVal = getAppSpecific("OCC GOOD MORAL CHARACTER 1.Good Moral Character Statement");
useAppSpecificGroupName = olduseAppSpecificGroupName;

if (goodMoralVal == "Yes") {
	closeTask("Background Review", "Not Applicable", "Background Review Automation", "Background Review Automation");
} else if (goodMoralVal == "No") {
	updateTask("Background Review", "Pending Review", "Background Review Automation", "Background Review Automation");
}