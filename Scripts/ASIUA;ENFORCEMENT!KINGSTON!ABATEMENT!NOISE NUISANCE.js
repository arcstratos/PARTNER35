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


    var yellComplaint = appHasCondition('Difficult Occupants','Applied','Yelling, Hollering','Hold');
    var musicComplaint = appHasCondition('Difficult Occupants','Applied','Amplified Music','Notice');
    
	enfContactArray = getContactArray();
	for(ca in enfContactArray) {
		enfContact = enfContactArray[ca];
		if (enfContact["contactType"] == "Violator") {
			logDebug("Violator Contact: ");
			//conType = conType.toLowerCase();
            var enfContactSeqNum = enfContact["refSeqNumber"];
            logDebug("Violator Contact Number = " + enfContactSeqNum);
            logDebug("Yell Complaint: " + yellComplaint);
            logDebug("Music Complaint: " + musicComplaint);
            if(yellComplaint){
                addContactStdCondition(enfContactSeqNum,'Difficult Occupants','Yelling, Hollering')  
            }
            if(musicComplaint){
                addContactStdCondition(enfContactSeqNum,'Difficult Occupants','Amplified Music')  
            }
        }
    }