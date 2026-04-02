var toPrecision = function (value) {
	var multiplier = 10000;
	return Math.round(value * multiplier) / multiplier;
};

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
var occupation = expression.getValue("ASI::INDIVIDUAL::Occupation");
var endodontics = expression.getValue("ASI::INDIVIDUAL::Dentist - Endodontics");
var oralMaxSurgery = expression.getValue("ASI::INDIVIDUAL::Dentist - Oral and Maxillofacial Surgery");
var oralPathology = expression.getValue("ASI::INDIVIDUAL::Dentist - Oral Pathology");
var orthodontics = expression.getValue("ASI::INDIVIDUAL::Dentist - Orthodontics");
var pediatricDentistry = expression.getValue("ASI::INDIVIDUAL::Dentist - Pediatric Dentistry");
var periodontics = expression.getValue("ASI::INDIVIDUAL::Dentist - Periodontics");
var prosthodontics = expression.getValue("ASI::INDIVIDUAL::Dentist - Prosthodontics");
var nurseAnesthetist = expression.getValue("ASI::INDIVIDUAL::Nurse - Nurse Anesthetist");
var nurseMidwife = expression.getValue("ASI::INDIVIDUAL::Nurse - Nurse Midwife");
var nursePractitioner = expression.getValue("ASI::INDIVIDUAL::Nurse - Nurse Practitioner");
var clinicalNurseSpecialist = expression.getValue("ASI::INDIVIDUAL::Nurse - Clinical Nurse Specialist");

var totalRowCount = expression.getTotalRowCount();

if (occupation.value != null && String(occupation.value).indexOf("Dentist") != -1) {
	endodontics.hidden = false;
	expression.setReturn(endodontics);
	oralMaxSurgery.hidden = false;
	expression.setReturn(oralMaxSurgery);
	oralPathology.hidden = false;
	expression.setReturn(oralPathology);
	orthodontics.hidden = false;
	expression.setReturn(orthodontics);
	pediatricDentistry.hidden = false;
	expression.setReturn(pediatricDentistry);
	periodontics.hidden = false;
	expression.setReturn(periodontics);
	prosthodontics.hidden = false;
	expression.setReturn(prosthodontics);

	nurseAnesthetist.hidden = true;
	nurseAnesthetist.value = "UNCHECKED";
	expression.setReturn(nurseAnesthetist);
	nurseMidwife.hidden = true;
	nurseMidwife.value = "UNCHECKED";
	expression.setReturn(nurseMidwife);
	nursePractitioner.hidden = true;
	nursePractitioner.value = "UNCHECKED";
	expression.setReturn(nursePractitioner);
	clinicalNurseSpecialist.hidden = true;
	clinicalNurseSpecialist.value = "UNCHECKED";
	expression.setReturn(clinicalNurseSpecialist);
} else if (occupation.value != null && String(occupation.value).indexOf("Nurse") != -1) {
	nurseAnesthetist.hidden = false;
	expression.setReturn(nurseAnesthetist);
	nurseMidwife.hidden = false;
	expression.setReturn(nurseMidwife);
	nursePractitioner.hidden = false;
	expression.setReturn(nursePractitioner);
	clinicalNurseSpecialist.hidden = false;
	expression.setReturn(clinicalNurseSpecialist);

	endodontics.hidden = true;
	endodontics.value = "UNCHECKED";
	expression.setReturn(endodontics);
	oralMaxSurgery.hidden = true;
	oralMaxSurgery.value = "UNCHECKED";
	expression.setReturn(oralMaxSurgery);
	oralPathology.hidden = true;
	oralPathology.value = "UNCHECKED";
	expression.setReturn(oralPathology);
	orthodontics.hidden = true;
	orthodontics.value = "UNCHECKED";
	expression.setReturn(orthodontics);
	pediatricDentistry.hidden = true;
	pediatricDentistry.value = "UNCHECKED";
	expression.setReturn(pediatricDentistry);
	periodontics.hidden = true;
	periodontics.value = "UNCHECKED";
	expression.setReturn(periodontics);
	prosthodontics.hidden = true;
	prosthodontics.value = "UNCHECKED";
	expression.setReturn(prosthodontics);
} else {
	nurseAnesthetist.hidden = true;
	nurseAnesthetist.value = "UNCHECKED";
	expression.setReturn(nurseAnesthetist);
	nurseMidwife.hidden = true;
	nurseMidwife.value = "UNCHECKED";
	expression.setReturn(nurseMidwife);
	nursePractitioner.hidden = true;
	nursePractitioner.value = "UNCHECKED";
	expression.setReturn(nursePractitioner);
	clinicalNurseSpecialist.hidden = true;
	clinicalNurseSpecialist.value = "UNCHECKED";
	expression.setReturn(clinicalNurseSpecialist);

	endodontics.hidden = true;
	endodontics.value = "UNCHECKED";
	expression.setReturn(endodontics);
	oralMaxSurgery.hidden = true;
	oralMaxSurgery.value = "UNCHECKED";
	expression.setReturn(oralMaxSurgery);
	oralPathology.hidden = true;
	oralPathology.value = "UNCHECKED";
	expression.setReturn(oralPathology);
	orthodontics.hidden = true;
	orthodontics.value = "UNCHECKED";
	expression.setReturn(orthodontics);
	pediatricDentistry.hidden = true;
	pediatricDentistry.value = "UNCHECKED";
	expression.setReturn(pediatricDentistry);
	periodontics.hidden = true;
	periodontics.value = "UNCHECKED";
	expression.setReturn(periodontics);
	prosthodontics.hidden = true;
	prosthodontics.value = "UNCHECKED";
	expression.setReturn(prosthodontics);
}