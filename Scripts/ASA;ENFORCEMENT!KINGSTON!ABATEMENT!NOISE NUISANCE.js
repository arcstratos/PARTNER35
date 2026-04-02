VIOL = loadASITable("VIOL");

	if (VIOL.length >0){
        //logDebug("Inside VIOL table");
		for (vI in VIOL){
			//var vioCited = VIOL[vI]["Violation"];
			//var vioCounts = VIOL[vI]["Number of Counts"];
			var vioFees = VIOL[vI]["Assess Fees"];
            
            if (vioFees == 'Amplified Music') {
	           updateFee("KNG01", "KNGSTN", "FINAL", 1, "Y");
            }
            else if(vioFees == 'Yelling'){
	           updateFee("KNG02", "KNGSTN", "FINAL", 1, "Y");       
            }
			
		}
	}
    else{
        logDebug("VIOL table empty");  
    }