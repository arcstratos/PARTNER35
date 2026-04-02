//WTUA:SANITATION/FRANCHISE/ENFORCEMENT/NA

//Workflow correction
if (wfTask == "Case Opened") {
	if (wfStatus == "Notice of Contract Violation") {
		deactivateTask("Payment Review");
	}
}

//Script 166
//10/09/2019, ghess changed "Creation Date" to "Completion Date" per Cassi request 
// also modified to search for SR records by app name
//10/10/2019, adding check for rec status "Closed-Referred to Enforcement"
//10/17/2019, added include to update totals
var aryChildSRRecs = new Array;
var aryChildSRRecsFiltered = new Array;

// On the Enforcement Record
if(wfTask == "Source of LD Information" && wfStatus == "Copy from SR Investigation Records")
{
	logDebug("Looking for SR Investigation records for updates...");
	var thisCap = aa.cap.getCap(capId).getOutput();
	var thisCapModel = thisCap.getCapModel();
	var thisCapAppName = thisCapModel.getSpecialText();
	//aa.print("thisCapAppName = " + thisCapAppName);

	var SRStartDate = new Date(getAppSpecific("Review Period Start Date"));
	var SREndDate = new Date(getAppSpecific("Review Period End Date"));
	logDebug("Start Date = " + SRStartDate);
	logDebug("End Date = " + SREndDate);

	//collect SR Records based on matching Application Names
	var emptyCm1 = aa.cap.getCapModel().getOutput();
	var emptyCt1 = emptyCm1.getCapType();
	
	//objectExplore1(emptyCt1);

	emptyCt1.setGroup("Sanitation");
	emptyCt1.setType("Franchise");
	emptyCt1.setSubType("SR Investigation");
	emptyCt1.setCategory("NA");
	//emptyCt1.setCapStatus("Active");
	emptyCm1.setSpecialText(thisCapAppName);
	emptyCm1.setCapType(emptyCt1);

	var getCapResult = aa.cap.getCapIDListByCapModel(emptyCm1);
	if (getCapResult.getSuccess()) {
		aryChildSRRecs = getCapResult.getOutput();
	} else {
		aryChildSRRecs = [];
	}
		
	for(thisSRRec in aryChildSRRecs){

		SRRecCapId = aryChildSRRecs[thisSRRec].getCapID();
		//aa.print("");
		//aa.print("SRRecCapId = " + SRRecCapId);
		SRRecCap = aa.cap.getCap(SRRecCapId).getOutput();
		appName = SRRecCap.getSpecialText();

		SRRecCapModel = SRRecCap.getCapModel();
		SRRecAltId = SRRecCapModel.getAltID();
		SRRecStatus = SRRecCapModel.getCapStatus()
		//aa.print("SRRecAltId = " + SRRecAltId);
		//aa.print("SRRecStatus = " + SRRecStatus);
		//aa.print("appName = " + appName);
		
		completionDate = getAppSpecific("Completion Date",SRRecCapId);
		//aa.print("completionDate = " + completionDate);
		if (completionDate != null && completionDate != "" && SRRecStatus == "Closed-Referred to Enforcement") {
			var thisSRFileDate = convertDate(getAppSpecific("Completion Date",SRRecCapId));
			logDebug("Checking SR Investigation record: " + SRRecAltId);
			logDebug("Enforcement SR Investigation Type   = " + getAppSpecific("SR Investigation Type",capId));
			logDebug("Investigation SR Investigation Type = " + getAppSpecific("SR Investigation Type",SRRecCapId));
			//aa.print("Start Date = " + SRStartDate);
			logDebug("Completion Date = " + thisSRFileDate);
			//aa.print("End Date = " + SREndDate);
			// Filter for SR Records in the selected dates
			if((thisSRFileDate >= SRStartDate && thisSRFileDate <=SREndDate) && (getAppSpecific("SR Investigation Type",capId) == getAppSpecific("SR Investigation Type",SRRecCapId))){
				// Add to filtered List
				//aa.print("Start Date = " + SRStartDate);
				//aa.print("Completion Date = " + thisSRFileDate);
				//aa.print("End Date = " + SREndDate);
				aryChildSRRecsFiltered.push(SRRecCapId);
				logDebug("Copying data from SR record: "+ SRRecAltId);
			}
		}
	}

	if(aryChildSRRecsFiltered.length > 0){
		logDebug("<br>" + aryChildSRRecsFiltered.length + " SR Investigation records found that match dates and type");
	}
	for(thisSRFilt in aryChildSRRecsFiltered){
		SRFiltCapId = aryChildSRRecsFiltered[thisSRFilt]

		SRFiltCap = aa.cap.getCap(SRFiltCapId).getOutput();
		SRFiltCapModel = SRFiltCap.getCapModel();
		SRFiltAltId = SRFiltCapModel.getAltID();
		//SRFiltAltId = SRFiltCapId.getCustomID();
		
		logDebug("<br>Adding record " + SRFiltAltId + " to the list SR INVESTIGATION LDS on the Enforcement record");
		// For Each SR Record add a line in the Parent Enf Custom List
		var arySRRow = new Array;
		var arySRData = new Array;
		arySRData.push(["SR Investigation ID"]);
		arySRData.push(["SR #"]);
		arySRData.push(["SR Type"]); 
		arySRData.push(["SR Subtype"]); 
		arySRData.push(["SR LD Assessed"]); 
		arySRData.push(["SR LD Status"]); 
		arySRData.push(["Requested Appeal Amount"]); 
		arySRData.push(["Approved Appeal Amount"]); 
		arySRData.push(["Final Amount Due"]); 
		arySRData.push(["Final Amount Paid"]); 
		arySRData.push(["Notes (Internal)"]); 
		arySRData[0]["SR Investigation ID"] = SRFiltAltId
		arySRData[0]["SR #"] = getAppSpecific("SR Number",SRFiltCapId)
		arySRData[0]["SR Type"] = getAppSpecific("SR Type",SRFiltCapId)
		arySRData[0]["SR Subtype"] = getAppSpecific("Service Subtype",SRFiltCapId)
		arySRData[0]["SR LD Assessed"] = getAppSpecific("Potential LD Amount",SRFiltCapId);
		arySRData[0]["SR LD Status"] = "";
		arySRData[0]["Requested Appeal Amount"] = 0;
		arySRData[0]["Approved Appeal Amount"] = 0;
		arySRData[0]["Final Amount Due"] = 0;
		arySRData[0]["Final Amount Paid"] = 0;
		arySRData[0]["Notes (Internal)"] = "";
		arySRRow.push(arySRData[0]);
		addASITable2("SR INVESTIGATION LDS", arySRRow, capId);
	}
	// update custom field totals
	include("UPDATE_FRA_ENF_ASI_FROM_ASIT");
	
	updateTask("Source of LD Information","SR Information Copied","","");
}
	
function addASITable2(tableName, tableValueArray) // optional capId
{
	//  tableName is the name of the ASI table
	//  tableValueArray is an array of associative array values.  All elements MUST be either a string or asiTableVal object
	var itemCap = capId
		if (arguments.length > 2)
			itemCap = arguments[2]; // use cap ID specified in args

		var tssmResult = aa.appSpecificTableScript.getAppSpecificTableModel(itemCap, tableName)

		if (!tssmResult.getSuccess()) {
			logDebug("**WARNING: error retrieving app specific table " + tableName + " " + tssmResult.getErrorMessage());
			return false
		}

	var tssm = tssmResult.getOutput();
	var tsm = tssm.getAppSpecificTableModel();
	var fld = tsm.getTableField();
	var fld_readonly = tsm.getReadonlyField(); // get Readonly field

	for (thisrow in tableValueArray) {

		var col = tsm.getColumns()
			var coli = col.iterator();
		while (coli.hasNext()) {
			var colname = coli.next();
			logDebug("Column Name: " + colname.getColumnName());
			if (!tableValueArray[thisrow][colname.getColumnName()]) {
				logDebug("addToASITable: null or undefined value supplied for column " + colname.getColumnName() + ", setting to empty string");
				tableValueArray[thisrow][colname.getColumnName()] = "";
			}
			
			if (typeof(tableValueArray[thisrow][colname.getColumnName()].fieldValue) != "undefined") // we are passed an asiTablVal Obj
			{
				fld.add(tableValueArray[thisrow][colname.getColumnName()].fieldValue);
				fld_readonly.add(tableValueArray[thisrow][colname.getColumnName()].readOnly);
				//fld_readonly.add(null);
			} else // we are passed a string
			{
				fld.add(tableValueArray[thisrow][colname.getColumnName()]);
				fld_readonly.add(null);
			}
		}

		tsm.setTableField(fld);

		tsm.setReadonlyField(fld_readonly);

	}

	var addResult = aa.appSpecificTableScript.editAppSpecificTableInfos(tsm, itemCap, currentUserID);

	if (!addResult.getSuccess()) {
		logDebug("**WARNING: error adding record to ASI Table:  " + tableName + " " + addResult.getErrorMessage());
		return false
	} else
		logDebug("Successfully added record to ASI Table: " + tableName);

}
