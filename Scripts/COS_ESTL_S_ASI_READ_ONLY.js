/*------------------------------------------------------------------------------------------------------/
| Program		: COS_ESTL_S_ASI_READ_ONLY.js
| Event			: Expression script
| SMS			: PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #5
| Created by	: Asma'a Taijoon
| Created at	: 26/11/2018
/------------------------------------------------------------------------------------------------------*/
var servProvCode = expression.getValue("$$servProvCode$$").value;

var electroFld = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Electrology");
var skinFld = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Skin Care Services");
var manicFld = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Manicuring Services");
var hairFld = expression.getValue("ASI::COS SERVICES RENDERED CHECKBOX::Natural Hair Cultivation");

if ((electroFld.value != null && (electroFld.value.equalsIgnoreCase('YES') || electroFld.value.equalsIgnoreCase('Y') || electroFld.value.equalsIgnoreCase('CHECKED')
		|| electroFld.value.equalsIgnoreCase('SELECTED') || electroFld.value.equalsIgnoreCase('TRUE') || electroFld.value.equalsIgnoreCase('ON')))) {

	electroFld.readOnly = true;
	expression.setReturn(electroFld);
} else {
	electroFld.readOnly = false;
	expression.setReturn(electroFld);
}

if ((skinFld.value != null && (skinFld.value.equalsIgnoreCase('YES') || skinFld.value.equalsIgnoreCase('Y') || skinFld.value.equalsIgnoreCase('CHECKED')
		|| skinFld.value.equalsIgnoreCase('SELECTED') || skinFld.value.equalsIgnoreCase('TRUE') || skinFld.value.equalsIgnoreCase('ON')))) {

	skinFld.readOnly = true;
	expression.setReturn(skinFld);
} else {
	skinFld.readOnly = false;
	expression.setReturn(skinFld);
}

if ((manicFld.value != null && (manicFld.value.equalsIgnoreCase('YES') || manicFld.value.equalsIgnoreCase('Y') || manicFld.value.equalsIgnoreCase('CHECKED')
		|| manicFld.value.equalsIgnoreCase('SELECTED') || manicFld.value.equalsIgnoreCase('TRUE') || manicFld.value.equalsIgnoreCase('ON')))) {

	manicFld.readOnly = true;
	expression.setReturn(manicFld);
} else {
	manicFld.readOnly = false;
	expression.setReturn(manicFld);
}

if ((hairFld.value != null && (hairFld.value.equalsIgnoreCase('YES') || hairFld.value.equalsIgnoreCase('Y') || hairFld.value.equalsIgnoreCase('CHECKED')
		|| hairFld.value.equalsIgnoreCase('SELECTED') || hairFld.value.equalsIgnoreCase('TRUE') || hairFld.value.equalsIgnoreCase('ON')))) {

	hairFld.readOnly = true;
	expression.setReturn(hairFld);
} else {
	hairFld.readOnly = false;
	expression.setReturn(hairFld);
}