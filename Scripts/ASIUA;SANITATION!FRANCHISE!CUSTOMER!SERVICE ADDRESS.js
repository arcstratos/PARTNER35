//ASIUA:Sanitation/Franchise/Customer/Service Address
try{

	var volEstBlack = 0;
	var volEstBlue = 0;
	var volEstGreen = 0;
	var volEstBrown = 0;
	
	//for each row in table
	for(ac in ACCOUNTSERVICES)
	{
		var containerColor = ACCOUNTSERVICES[ac]["Container Color"] + "";
		//aa.print("Looking at Container Color: >" + containerColor + "<");
		
		quantity = parseInt(ACCOUNTSERVICES[ac]["Quantity"]);
		//aa.print("quantity = " + quantity);
		
		//look up container value for estimate
		// Standard Choice "Container Value For Estimate"
		containerSize = ACCOUNTSERVICES[ac]["Container Size"];
		estValue = parseFloat(lookup("CONTAINER ESTIMATE VALUE", containerSize));
		//aa.print("estValue = " + estValue);

		//get weekly frequency
 		//aa.print("ACCOUNTSERVICES[ac][Weekly Frequency] = " + ACCOUNTSERVICES[ac]["Weekly Frequency"]);
		//aa.print("ACCOUNTSERVICES[ac][On Call] = " + ACCOUNTSERVICES[ac]["On Call"]);
		var weeklyFrequency = parseInt(ACCOUNTSERVICES[ac]["Weekly Frequency"]);
		if (ACCOUNTSERVICES[ac]["On Call"]=="Yes" && weeklyFrequency==0 ) {
			weeklyFrequency = 1;
		}
		//aa.print("weeklyFrequency = " + weeklyFrequency);

		switch(containerColor) {
			case "Black":
				volEstBlack += estValue * quantity * weeklyFrequency;
				//aa.print("Inside Case: volEstBlack = " + volEstBlack);
				break;
			case "Blue":
				volEstBlue += estValue * quantity * weeklyFrequency;
				//aa.print("Inside Case: volEstBlue = " + volEstBlue);
				break;
			 case "Green":
				volEstGreen += estValue * quantity * weeklyFrequency;
				//aa.print("Inside Case: volEstGreen = " + volEstGreen);
				break;
			case "Brown":
				volEstBrown += estValue * quantity * weeklyFrequency;
				//aa.print("Inside Case: volEstBrown = " + volEstBrown);
				break;
			case "Black-Blue":
				volEstBlack += .5 * (estValue * quantity * weeklyFrequency);
				volEstBlue += .5 * (estValue * quantity * weeklyFrequency);
				//aa.print("Inside Case: volEstBlack = " + volEstBlack + ", volEstBlue = " + volEstBlue);
				break;
			case "Black-Green":
				volEstBlack += .5 * (estValue * quantity * weeklyFrequency);
				volEstGreen += .5 * (estValue * quantity * weeklyFrequency);
				//aa.print("Inside Case: volEstBlack = " + volEstBlack + ", volEstGreen = " + volEstGreen);
				break;
			case "Blue-Green":
				volEstBlue += .5 * (estValue * quantity * weeklyFrequency);
				volEstGreen += .5 * (estValue * quantity * weeklyFrequency);
				//aa.print("Inside Case: volEstBlue = " + volEstBlue + ", volEstGreen = " + volEstGreen);
				break;
			default:
				logDebug("Selected invalid container color: " + containerColor);
		}
		//aa.print("");
	}

	// update volume estimates
	editAppSpecific("Weekly Black Volume Estimate", volEstBlack.toFixed(2));
	editAppSpecific("Weekly Blue Volume Estimate", volEstBlue.toFixed(2));
	editAppSpecific("Weekly Green Volume Estimate", volEstGreen.toFixed(2));
	editAppSpecific("Weekly Brown Volume Estimate", volEstBrown.toFixed(2));

	//aa.print("volEstBlack = " + volEstBlack.toFixed(2));
	//aa.print("volEstBlue = " + volEstBlue.toFixed(2));
	//aa.print("volEstGreen = " + volEstGreen.toFixed(2));
	//aa.print("volEstBrown = " + volEstBrown.toFixed(2));


}catch(err){
    logDebug("A JavaScript Error occurred:  ASIUA:Sanitation/Franchise/Customer/Service Address: " + err.message);
	logDebug(err.stack);
}
