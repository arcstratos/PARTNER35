/*------------------------------------------------------------------------------------------------------/
| Program		: COS_ESTL_L_PREVENT_MULTIPLE_ACTIVE.js
| Event			: Expression script
| SMS			: PRJAUT-2018-01222 - Cosmetology Establishment Limited Specialties US #3
| Created by	: Asma'a Taijoon
| Created at	: 26/11/2018
/------------------------------------------------------------------------------------------------------*/
var toPrecision = function(value) {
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

try{
    var servProvCode = expression.getValue("$$servProvCode$$").value;
    var form = expression.getValue("ASIT::COS SERVICES RENDERED::FORM");
    
    var totalRowCount = expression.getTotalRowCount();
    var doCancel = false;
    var skin = 0;
    var mani = 0;
    var elec = 0;
    var natu = 0;
	var debugMessage = "";
    
    for (var rowIndex = 0; rowIndex < totalRowCount; rowIndex++) {
    
    	var service = expression.getValue(rowIndex, "ASIT::COS SERVICES RENDERED::Services Rendered");
    	var status = expression.getValue(rowIndex, "ASIT::COS SERVICES RENDERED::Status");
    
    	if(service.value == "Skin Care Services" && status.value == "Active") skin++;
    	if(service.value == "Manicuring Services" && status.value == "Active") mani++;
    	if(service.value == "Electrology" && status.value == "Active") elec++;
    	if(service.value == "Natural Care Cultivation" && status.value == "Active") natu++;
    	
    	if(skin > 1 || mani > 1 || elec > 1 || natu > 1) {
    		doCancel = true;
    	}
		
		
		
    	if (doCancel) {
    		form.blockSubmit = true;
    		form.message = 'Only 1 active row per service type is allowed. Set the duplicate service type rows to Inactive and update the end date.';
    		expression.setReturn(rowIndex, form);
    		break;
    	}
    }

}
catch(err){
	form.message = err;
	expression.setReturn(form);
}