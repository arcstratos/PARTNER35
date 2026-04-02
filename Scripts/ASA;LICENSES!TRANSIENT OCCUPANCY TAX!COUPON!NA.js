try {
	//assess coupon fee; only invoice if in AA
	try{
		var invoice = "Y";
		if (publicUser) invoice = "N"
		updateFee("TOT_020", "LIC_TOT_APP", "FINAL", getAppSpecific("Taxable Receipts"), invoice, "N", null);
	}
	catch(TOTFeeErr){
		logDebug("Error Assessing TOT Fee");
	}
	//assess penaty and interest fees
	var calcDate = new Date();
	if (!publicUser){
		var dateRec = getAppSpecific("Date Received");
		calcDate = convertDate(dateRec);
	}
	else{
		var calcDateStr = dateFormatted((calcDate.getMonth() + 1), calcDate.getDate(), calcDate.getFullYear(), "MM/dd/YYYY");
		editAppSpecific("Date Received", calcDateStr);
	}
	//get coupon period start date
	var couponDateStr = getAppSpecific("TOT_Return_Year_month");
	var couponDateArr = couponDateStr.split("-");
	try{
		var couponDate = couponDateArr[1]+"/1/"+couponDateArr[0];
	}
	catch(CDE){
		logDebug("Error parsing coupon date");
		couponDate = false;
	}
	if (couponDate) {
		couponDate = convertDate(couponDate);
		//assume payment is due 45 days from the start of the coupon period
		couponDate = dateAdd(couponDate,45);
		//get late periods
		var periods = calcLicensePenaltyPeriods(couponDate, calcDate);
		calcTOTPenaltyFees(periods);
		logDebug ("Penalty Calculation as: couponDate " +couponDate+ " minus calcperiod " +calcDate+ "results in "+periods);		
	} else {
		logDebug("**WARN Coupon Date is empty");
	}
} catch (e) {
	logDebug("**WARN Error assessing penalty fees (Coupon): " + e);
}


/*
* function calculates the number of periods that have been incurred for calculating penalty fees
* modify the calculation per agency business rules
* expDate (javascript date) - expiration of due date
* calcDate (javascript date) - the date to perform the calculation from
*/
function calcLicensePenaltyPeriods(expDate,calcDate){
	//log dates
	logDebug("calc date: " + calcDate); 
	logDebug("exp date: " + expDate);
	//calc based on 30 calendar day intervals
	var days = Math.floor(dateDiff(expDate,calcDate));
	var periods = Math.floor(days/30);
	return periods;
}


//calculates TOT penalty and interest fees
function calcTOTPenaltyFees(periods){
	if (periods <=0 ) return true;
	var i = 0;
	var penaltyAmt = 0;
	var interestAmt = 0;
	//get total of TOT fees 
	var feeTotal = feeBalance("TOT_020");
	var i = 1;
	while (i <= periods){
		//assess penalty @ 10% with 10$ minimum
		var penalty = feeTotal * .1;
		if (penalty < 10) penalty = 10;
		penaltyAmt = penaltyAmt + penalty;
		//business rule: total penalty cannot exceed total tax
		if (penaltyAmt > feeTotal) penaltyAmt = feeTotal;
		//calc interest at 15% per period
		var interest = ((feeTotal*1 + penaltyAmt*1) * .015);
		interestAmt = interestAmt*1 + interest*1;
		i++;
	}
	try{
		//only invoice if in AA
		var invoice = "Y";
		if (publicUser) invoice = "N"
		//assess fee items
		logDebug("Penalty: " + penaltyAmt);
		logDebug("Interest: " + interestAmt);
		updateFee("TOT_040", "LIC_TOT_APP", "FINAL", penaltyAmt, invoice, "N", null);
		updateFee("TOT_050", "LIC_TOT_APP", "FINAL", interestAmt, invoice, "N", null);
	}
	catch(TotPenaltyErr){
		logDebug("Error assessing TOT penaty and interst fees: " + TotPenaltyErr);
	}
}




if (!publicUser){
	//CTRCA:LICENSES/TRANSIENT OCCUPANCY TAX/COUPON/NA

	//update alt ID if needed
	var currAltId = capId.getCustomID();
	if (currAltId.length() <= 13){
		currAltId = currAltId.split("-");
		var capModel = aa.cap.getCap(capId).getOutput().getCapModel();
		var DetailDesc = capModel.getCapWorkDesModel().getDescription();
		var newAltId = "CP" + DetailDesc + "-" + currAltId[1];
		aa.cap.updateCapAltID(capId, newAltId);
		//repair broken parent relationship if needed
		try{
			var DetailDescArr = DetailDesc.split("-");
			parentCapId = aa.cap.getCapID(DetailDescArr[0]+"-"+DetailDescArr[1]).getOutput();
			addParent(parentCapId);
		}
		catch(parentLinkE){
			logDebug("failed to find parent tax account" + parentLinkE);
		}
	}
	else{
		logDebug("Skipping altID Update " + currAltId.length());
	}

	try{
		//auto advance workflow
		if (publicUser){
			updateTask("Reporting","Accepted","online submission","");
			updateTask("Payment","Paid","online payment","");
			updateAppStatus("Closed","online payment");
		}
		else{
				updateTask("Reporting","Accepted","paper submission","");
		}
	}
	catch(WFErr){
		logDebug("Workflow automation error: " + WFErr);
	}

	//copy contacts
	try{
		copyContacts(parentCapId, capId);
	}
	catch(ContactCopyE){
		logDebug("Failed to copy contacts: " + ContactCopyE)
	}
}