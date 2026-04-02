var toPrecision=function(value){
  var multiplier=10000;
  return Math.round(value*multiplier)/multiplier;
}
function addDate(iDate, nDays){ 
	if(isNaN(nDays)){
		throw("Day is a invalid number!");
	}
	return expression.addDate(iDate,parseInt(nDays));
}

function diffDate(iDate1,iDate2){
	return expression.diffDate(iDate1,iDate2);
}

function parseDate(dateString){
	return expression.parseDate(dateString);
}

function formatDate(dateString,pattern){ 
	if(dateString==null||dateString==''){
		return '';
	}
	return expression.formatDate(dateString,pattern);
}

var servProvCode=expression.getValue("$$servProvCode$$").value;
var variable0=expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist Status");
var variable1=expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist License Number");
var variable2=expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist Name");
var variable3=expression.getValue("ASI::PIC INFORMATION PHARMACY::Pharmacist Application Number");


var totalRowCount = expression.getTotalRowCount();

if(variable0.value!=null && (variable0.value.equals(String("Pharmacist holds an ACTIVE license in Michigan."))||
   (variable0.value!=null && variable0.value.equals(String("Pharmacist has a pending application for licensure in Michigan."))))){
			
			variable2.value = "";
			variable2.hidden=false;
			variable2.readOnly=true;
			variable2.required=false;
			expression.setReturn(variable2);
			
		}else{
			
			variable1.value="";
			variable1.required=false;
			variable1.hidden=true;
			expression.setReturn(variable1);
			
			
			variable2.value="";
			variable2.required=false;
			variable2.hidden=true;
			expression.setReturn(variable2);
			
			variable3.value="";
			variable3.required=false;
			variable3.hidden=true;
			expression.setReturn(variable3);
			
		}
			
		if (variable0.value.equals(String("Pharmacist holds an ACTIVE license in Michigan."))){
			
			variable1.message="";
			variable1.value="";
			variable1.hidden=false;
			variable1.required=true;
			expression.setReturn(variable1);
			
			variable3.value="";
			variable3.hidden=true;
			variable3.required=false;
			expression.setReturn(variable3);
			
		}
				
		if(variable0.value.equals(String("Pharmacist has a pending application for licensure in Michigan."))){

			variable1.value="";
			variable1.hidden=true;
			variable1.required=false;
			expression.setReturn(variable1);
			
			variable3.message="";
			variable3.value = "";
			variable3.hidden=false;
			variable3.required=true;
			expression.setReturn(variable3);
			
		}
