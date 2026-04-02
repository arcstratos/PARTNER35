//UPDATE_FRA_ENF_ASI_FROM_ASIT
var amtAssessed = 0;
var amtReqAppeal = 0;
var amtApprAppeal = 0;
var amtFinalDue = 0;
var amtFinalPaid = 0;

logDebug("Totaling values in Custom List: SR INVESTIGATION LDS");
tmpTable = loadASITable("SR INVESTIGATION LDS");
if (tmpTable && tmpTable.length > 0) {
	//newTable = new Array();

	//get each rown in the table
	for (var rowIndex in tmpTable) {
		//logDebug("rowIndex = " + rowIndex);
		thisRow = tmpTable[rowIndex];
		
		//find the column fields and addup
		/********************************************************
		logDebug("SR LD Assessed = " + thisRow["SR LD Assessed"]);
		logDebug("Requested Appeal Amount = " + thisRow["Requested Appeal Amount"]);
		logDebug("Approved Appeal Amount = " + thisRow["Approved Appeal Amount"]);
		logDebug("Final Amount Due = " + thisRow["Final Amount Due"]);
		logDebug("Final Amount Paid = " + thisRow["Final Amount Paid"]);
		********************************************************/

		amtAssessed = amtAssessed + (thisRow["SR LD Assessed"] * 1);
		amtReqAppeal = amtReqAppeal + (thisRow["Requested Appeal Amount"] * 1);
		amtApprAppeal = amtApprAppeal + (thisRow["Approved Appeal Amount"] * 1);
		amtFinalDue = amtFinalDue + (thisRow["Final Amount Due"] * 1);
		amtFinalPaid = amtFinalPaid + (thisRow["Final Amount Paid"] * 1);

	}
}

logDebug("Totaling values in Custom List: LDS NOT FROM SR INVESTIGATION");

tmpTable = loadASITable("LDS NOT FROM SR INVESTIGATION");
if (tmpTable && tmpTable.length > 0) {
	//newTable = new Array();

	//get each rown in the table
	for (var rowIndex in tmpTable) {
		//logDebug("rowIndex = " + rowIndex);
		thisRow = tmpTable[rowIndex];
		
		//find the column fields and addup
		/********************************************************
		logDebug("LD Assessed = " + thisRow["LD Assessed"]);
		logDebug("Requested Appeal Amount = " + thisRow["Requested Appeal Amount"]);
		logDebug("Approved Appeal Amount = " + thisRow["Approved Appeal Amount"]);
		logDebug("Final Amount Due = " + thisRow["Final Amount Due"]);
		logDebug("Final Amount Paid = " + thisRow["Final Amount Paid"]);
		********************************************************/

		amtAssessed = amtAssessed + (thisRow["LD Assessed"] * 1);
		amtReqAppeal = amtReqAppeal + (thisRow["Requested Appeal Amount"] * 1);
		amtApprAppeal = amtApprAppeal + (thisRow["Approved Appeal Amount"] * 1);
		amtFinalDue = amtFinalDue + (thisRow["Final Amount Due"] * 1);
		amtFinalPaid = amtFinalPaid + (thisRow["Final Amount Paid"] * 1);

	}
}

//logDebug("Final Totals:");
logDebug("Total LD Assessed ($) = " + amtAssessed);
logDebug("Total Requested Appeal Amount = " + amtReqAppeal);
logDebug("Total Approved Appeal Amount = " + amtApprAppeal);
logDebug("Total Final Amount Due = " + amtFinalDue);
logDebug("Total Final Amount Paid = " + amtFinalPaid);

editAppSpecific("Total LD Assessed ($)",aa.util.round(amtAssessed,2));
editAppSpecific("Total Requested Appeal Amount",aa.util.round(amtReqAppeal,2));
editAppSpecific("Total Approved Appeal Amount",aa.util.round(amtApprAppeal,2));
editAppSpecific("Total Final Amount Due",aa.util.round(amtFinalDue,2));
editAppSpecific("Total Final Amount Paid",aa.util.round(amtFinalPaid,2));