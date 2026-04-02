var toPrecision = function (value) {
	var multiplier = 10000;
	return Math.round(value * multiplier) / multiplier;
}

function addDate(iDate, nDays) {
	if (isNaN(nDays)) {
		throw ("Day is a invalid number!");
	}
	return expression.addDate(iDate, parseInt(nDays));
}

function diffDate(iDate1, iDate2) {
	return expression.diffDate(iDate1, iDate2);
}

function parseDate(dateString) {
	return expression.parseDate(dateString);
}

function formatDate(dateString, pattern) {
	if (dateString == null || dateString == '') {
		return '';
	}
	return expression.formatDate(dateString, pattern);
}

var servProvCode = expression.getValue("$$servProvCode$$").value;
var businessName = expression.getValue("ASI::INDIVIDUAL::Business Name");
var firstName = expression.getValue("ASI::INDIVIDUAL::First Name");
var lastName = expression.getValue("ASI::INDIVIDUAL::Last Name");
var gender = expression.getValue("ASI::INDIVIDUAL::Gender");
var birthday = expression.getValue("ASI::INDIVIDUAL::Birthdate");
var school = expression.getValue("ASI::INDIVIDUAL::Professional School");
var gradYear = expression.getValue("ASI::INDIVIDUAL::Year Graduated");
var pooFN = expression.getValue("ASI::INDIVIDUAL::Principal Officer Owner First Name");
var pooLN = expression.getValue("ASI::INDIVIDUAL::Principal Officer Owner Last Name");
var pooT = expression.getValue("ASI::INDIVIDUAL::Principal Officer Owner Title");
var pr = expression.getValue("ASI::INFORMATION REPORTED::Peer Review");

var totalRowCount = expression.getTotalRowCount();

if (businessName.value != null && !businessName.value.equals(String(""))) {

	businessName.hidden = false;
	expression.setReturn(businessName);

	firstName.hidden = true;
	expression.setReturn(firstName);

	lastName.hidden = true;
	expression.setReturn(lastName);

	gender.hidden = true;
	expression.setReturn(gender);

	birthday.hidden = true;
	expression.setReturn(birthday);

	school.hidden = true;
	expression.setReturn(school);

	gradYear.hidden = true;
	expression.setReturn(gradYear);

	pooFN.hidden = false;
	expression.setReturn(pooFN);

	pooLN.hidden = false;
	expression.setReturn(pooLN);

	pooT.hidden = false;
	expression.setReturn(pooT);

	pr.hidden = false;
	expression.setReturn(pr);

	firstName.value = null;
	expression.setReturn(firstName);

	lastName.value = null;
	expression.setReturn(lastName);

	gender.value = null;
	expression.setReturn(gender);

	birthday.value = null;
	expression.setReturn(birthday);

	school.value = null;
	expression.setReturn(school);

	gradYear.value = null;
	expression.setReturn(gradYear);
} else if (firstName.value != null && !firstName.value.equals(String("")) && lastName.value != null && !lastName.value.equals(String(""))) {
	businessName.hidden = true;
	expression.setReturn(businessName);

	firstName.hidden = false;
	expression.setReturn(firstName);

	lastName.hidden = false;
	expression.setReturn(lastName);

	gender.hidden = false;
	expression.setReturn(gender);

	birthday.hidden = false;
	expression.setReturn(birthday);

	school.hidden = false;
	expression.setReturn(school);

	gradYear.hidden = false;
	expression.setReturn(gradYear);

	pooFN.hidden = true;
	expression.setReturn(pooFN);

	pooLN.hidden = true;
	expression.setReturn(pooLN);

	pooT.hidden = true;
	expression.setReturn(pooT);

	pr.hidden = true;
	expression.setReturn(pr);

	businessName.value = null;
	expression.setReturn(businessName);

	pooFN.value = null;
	expression.setReturn(pooFN);

	pooLN.value = null;
	expression.setReturn(pooLN);

	pooT.value = null;
	expression.setReturn(pooT);

	pr.value = null;
	expression.setReturn(pr);
}