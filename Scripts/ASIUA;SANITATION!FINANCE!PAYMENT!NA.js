//ASIUA:Sanitation/Finance/Payment/NA
try{
	// add up payment in table and update custom field total
	var totalPaid = 0.00;
	for(pp in PAYMENTPLAN)
	{
		//aa.print("Looking at Check Amount = " + PAYMENTPLAN[pp]["Check Amount"]);
		if (PAYMENTPLAN[pp]["Check Amount"] != "") {
			totalPaid += parseFloat(PAYMENTPLAN[pp]["Check Amount"]);
			//aa.print("Added to totalPaid: " + totalPaid);
		}
	}
	//aa.print("totalPaid.toFixed(2) = " + totalPaid.toFixed(2));
	editAppSpecific("Total Amount Paid", totalPaid.toFixed(2));
	
	//mimic expression FP_PP Balance Due...
	//ASI::PAYMENT INFO::Current Balance Due = [ASI::PAYMENT INFO::Total Amount Due] - [ASI::PAYMENT INFO::Total Amount Paid]
	var newCurrBalDue = parseFloat(AInfo["Total Amount Due"]) - totalPaid;
	editAppSpecific("Current Balance Due", newCurrBalDue.toFixed(2));
	//aa.print("Updated Current Balance Due: " + newCurrBalDue.toFixed(2));
	
}catch(err){
    logDebug("A JavaScript Error occurred: ASIUA:Sanitation/Finance/Payment/NA: " + err.message);
 logDebug(err.stack);
}
