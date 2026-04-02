if((variable0.value!=null && (variable0.value.equalsIgnoreCase('YES') || variable0.value.equalsIgnoreCase('Y') || variable0.value.equalsIgnoreCase('CHECKED') || variable0.value.equalsIgnoreCase('SELECTED') || variable0.value.equalsIgnoreCase('TRUE') || variable0.value.equalsIgnoreCase('ON')))){

			variable1.hidden=false;
			variable1.required=true;
        expression.setReturn(variable1);

			variable2.hidden=false;
		expression.setReturn(variable2);

			variable3.hidden=false;
		expression.setReturn(variable3);

			variable4.hidden=false;
			variable4.required=true;
		expression.setReturn(variable4);

			variable5.hidden=false;
			variable5.required=true;
		expression.setReturn(variable5);

			variable6.hidden=false;
		expression.setReturn(variable6);

			variable7.hidden=false;
			variable7.required=true;
		expression.setReturn(variable7);

		variable8.hidden=false;
			variable8.required=true;
		expression.setReturn(variable8);

		if((variable8.value!=null && (variable8.value.equalsIgnoreCase("United States") || variable8.value.equalsIgnoreCase("Canada")))){
			
			variable5.hidden=false;
			variable5.required=true;
			expression.setReturn(variable5);
			
			variable6.hidden=true;
			variable6.value="";
			variable6.required=false;
			expression.setReturn(variable6);
			
		}else{
			
			variable5.hidden=true;
			variable5.value="";
			variable5.required=false;
			expression.setReturn(variable5);
		
			variable6.hidden=false;
			variable6.required=true;
			expression.setReturn(variable6);
			
		}
	}else{ 
		variable1.hidden=true;
		variable1.required=false;
		expression.setReturn(variable1);
		variable2.hidden=true;
                variable2.required=false;
		expression.setReturn(variable2);
		variable3.hidden=true;
                variable3.required=false;
		expression.setReturn(variable3);
		variable4.hidden=true;
		variable4.required=false;
		expression.setReturn(variable4);
		variable5.hidden=true;
		variable5.required=false;
		expression.setReturn(variable5);
		variable6.hidden=true;
		variable6.required=false;
		expression.setReturn(variable6);
		variable7.hidden=true;
		variable7.required=false;
		expression.setReturn(variable7);
		variable8.hidden=true;
		variable8.required=false;
		expression.setReturn(variable8);
	}


if((variable20.value!=null && (variable20.value.equalsIgnoreCase('YES') || variable20.value.equalsIgnoreCase('Y') || variable20.value.equalsIgnoreCase('CHECKED') || variable20.value.equalsIgnoreCase('SELECTED') || variable20.value.equalsIgnoreCase('TRUE') || variable20.value.equalsIgnoreCase('ON')))){

			variable21.hidden=false;
			variable21.required=true
		expression.setReturn(variable21);

			variable22.hidden=false;
		expression.setReturn(variable22);
	}else{ 
		variable21.hidden=true;
		variable21.required=false
		expression.setReturn(variable21);
		variable22.hidden=true;
		variable22.required=false
		expression.setReturn(variable22);
	}


if((variable30.value!=null && (variable30.value.equalsIgnoreCase('YES') || variable30.value.equalsIgnoreCase('Y') || variable30.value.equalsIgnoreCase('CHECKED') || variable30.value.equalsIgnoreCase('SELECTED') || variable30.value.equalsIgnoreCase('TRUE') || variable30.value.equalsIgnoreCase('ON')))){

			variable31.hidden=false;
			variable31.required=true
		expression.setReturn(variable31);

			variable32.hidden=false;
		expression.setReturn(variable32);

			variable33.hidden=false;
			variable33.required=true
		expression.setReturn(variable33);
	}else{ 
		variable31.hidden=true;
		variable31.required=false
		expression.setReturn(variable31);
		variable32.hidden=true;
		variable32.required=false
		expression.setReturn(variable32);
		variable33.hidden=true;
		variable33.required=false
		expression.setReturn(variable33);
	}

if((variable40.value!=null && (variable40.value.equalsIgnoreCase('YES') || variable40.value.equalsIgnoreCase('Y') || variable40.value.equalsIgnoreCase('CHECKED') || variable40.value.equalsIgnoreCase('SELECTED') || variable40.value.equalsIgnoreCase('TRUE') || variable40.value.equalsIgnoreCase('ON')))){

			variable41.hidden=false;
			variable41.required=true
		expression.setReturn(variable41);

			variable42.hidden=false;
			variable42.required=true
		expression.setReturn(variable42);

			variable43.hidden=false;
			variable43.required=true
		expression.setReturn(variable43);
	}else{ 
		variable41.hidden=true;
		variable41.required=false
		expression.setReturn(variable41);
		variable42.hidden=true;
		variable42.required=false
		expression.setReturn(variable42);
		variable43.hidden=true;
		variable43.required=false
		expression.setReturn(variable43);
	}

if((variable50.value!=null && (variable50.value.equalsIgnoreCase('YES') || variable50.value.equalsIgnoreCase('Y') || variable50.value.equalsIgnoreCase('CHECKED') || variable50.value.equalsIgnoreCase('SELECTED') || variable50.value.equalsIgnoreCase('TRUE') || variable50.value.equalsIgnoreCase('ON')))){

			variable51.hidden=false;
			variable51.required=true
		expression.setReturn(variable51);

				}else{ 
		variable51.hidden=true;
		variable51.required=false
		expression.setReturn(variable51);
	}

if((variable60.value!=null && (variable60.value.equalsIgnoreCase('YES') || variable60.value.equalsIgnoreCase('Y') || variable60.value.equalsIgnoreCase('CHECKED') || variable60.value.equalsIgnoreCase('SELECTED') || variable60.value.equalsIgnoreCase('TRUE') || variable60.value.equalsIgnoreCase('ON')))){

			variable61.hidden=false;
			variable61.required=true
		expression.setReturn(variable61);

				}else{ 
		variable61.hidden=true;
		variable61.required=false
		expression.setReturn(variable61);
	}


if(variable70.value!=null && variable70.value.equals(String(""))){

		       variable70.message="Please Update Your Phone Number";
	   expression.setReturn(variable70);
	}

if(variable71.value!=null && variable71.value.equals(String(""))){

		       variable71.message="Please Update Your E-mail Address";
	   expression.setReturn(variable71);
	}

