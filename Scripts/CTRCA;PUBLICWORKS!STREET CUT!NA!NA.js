var streetIDs = getAppSpecific("LocationID"); 
var gisobjectsIdsArray = streetIDs.split(",")
    for (var index = 0; index < gisobjectsIdsArray.length; index++) { 
        addGISObject("PARTNER35","Road Centerlines",gisobjectsIdsArray[index]);
    }
function addGISObject(gisServiceName, gisLayerName, gisID)
{
    var thisCap = null;
        if (arguments.length > 3)
            thisCap = arguments[3]; 
        else
            thisCap = capId;
            var retval = aa.gis.addCapGISObject(thisCap, gisServiceName, gisLayerName, gisID); 
        if (retval.getSuccess()) {
            logDebug("(addGISObject) Successfully added GIS object: " + gisLayerName + "ID: " + gisID);
            return true;
        } else {
            logDebug("(addGISObject) **ERROR: Could not add GIS Object. Reason is: " + retval.getErrorType() + ":" + retval.getErrorMessage()); 
        return false;
        } 
}

try{  

//1. GIS Buffer for Capital Improvement
gisArray = getGISBufferInfo('PARTNER35', 'Capital Improvement Projects', 500,'ProjectName','Type','Location','EndDate');

// Log the result and count
xcount = gisArray.length;
logDebug("GIS buffer info retrieved. Array contents: " + JSON.stringify(gisArray));
logDebug("Number of GIS records found: " + xcount);

    if (xcount > 0) {
    logDebug("Processing " + xcount + " GIS records...");
    for (x in gisArray) {
        logDebug("Processing GIS record #" + x + ": " + JSON.stringify(gisArray[x]));
        
        var projectName = gisArray[x]['ProjectName'];
        logDebug("Project Name: " + projectName);
        var projectLocation = gisArray[x]['Location'];
        logDebug("Project Location: " + projectLocation);
        var projectType = gisArray[x]['Type'];
        logDebug("Project Type: " + projectType);
        var projectEnd = gisArray[x]['EndDate'];
        logDebug("Project End: " + projectEnd);
        
        }
//2. Get parameters for email
    var itemCap = capId;
    var id1 = itemCap.ID1;
    var id2 = itemCap.ID2;
    var id3 = itemCap.ID3;
    //get capIDScriptModel to pass into aa.document.sendEmailAndSaveAsDocument
    var capIDScriptModel = aa.cap.createCapIDScriptModel(id1, id2, id3);

	bldContactArray = getContactArray();
	for(ca in bldContactArray) {
		bldContact = bldContactArray[ca];
		if (bldContact["contactType"] == "Applicant") {
			logDebug("Applicant Contact: ");
			//conType = conType.toLowerCase();
            var bldContactEmail = bldContact["email"];
            logDebug("Applicant Email = " + bldContactEmail);
        }
    }
    
    var capIDString = capId.getCustomID();
    
    var reportParameters = aa.util.newHashMap();
    reportParameters.put("altId", capIDString);
    reportParameters.put("serviceProviderCode", "PARTNER35");

    var emailParameters = aa.util.newHashtable();
    //emailParameters.put("altID",capId.getCustomID());
    var acaUrl = "https://aca-NONPROD2.accela.com/PARTNER35";

    getACARecordParam4Notification2(emailParameters,acaUrl);

    getContactParams4Notification2(emailParameters,"Applicant");

    getReporingInfoStandards4Notification(emailParameters, "Reporting Information Standards");
    
                var itemCapId = capId;
                var itemCapIDString = itemCapId.getCustomID();
				var itemCap = aa.cap.getCap(itemCapId).getOutput();
				var itemCapName = itemCap.getSpecialText();
				var itemCapStatus = itemCap.getCapStatus();
				var itemFileDate = itemCap.getFileDate();
				var itemCapTypeAlias = itemCap.getCapType().getAlias();
				var itemAppTypeResult = itemCap.getCapType();
				var itemAppTypeString = itemAppTypeResult.toString();
				var itemAppTypeArray = itemAppTypeString.split("/");
				var itemModule = itemCap.getCapModel().getModuleName();
				//var capIDScriptModel = aa.cap.createCapIDScriptModel(itemCapId.getID1(), itemCapId.getID2(), itemCapId.getID3());
				//var itemHouseCount;
				//var itemFeesInvoicedTotal;
				//var itemBalanceDue = 0;
				//var departmentNameUserID;
				//var departmentName;
    

    addParameter(emailParameters, "$$altID$$", capIDString);
    addParameter(emailParameters, "$$recordName$$", itemCapName);
    addParameter(emailParameters, "$$recordAlias$$", itemCapTypeAlias);
    addParameter(emailParameters, "$$recordStatus$$", itemCapStatus);
    addParameter(emailParameters, "$$fileDate$$", itemFileDate);
    addParameter(emailParameters, "$$projectName$$", projectName);
    addParameter(emailParameters, "$$projectLocation$$", projectLocation);
    addParameter(emailParameters, "$$projectType$$", projectType);
    addParameter(emailParameters, "$$projectEnd$$", projectEnd);
    //addParameter(emailParameters, "$$balanceDue$$", "$" + parseFloat(itemBalanceDue).toFixed(2));
    //addParameter(emailParameters, "$$workDesc$$", (workDesc) ? workDesc : "");

//3. Send email to applicant
    aa.document.sendEmailAndSaveAsDocument("noreply@accela.com", bldContactEmail, "", "PLNG_BUFFER_ACTIVE_CIP", emailParameters, capIDScriptModel, null);
    //sendNotificationLocal("noreply@accela.com", bldContactEmail, "", "PLNG_BUFFER_ACTIVE_CIP", emailParameters, null, itemCapId);
    /*
    if(wfTask.equals("Permit Issuance") && wfStatus.equals("Issued")){
    var sysDateYYYYMMDD = dateFormatted(sysDate.getMonth(),sysDate.getDayOfMonth(),sysDate.getYear(),"YYYY-MM-DD");
    var sendBuildingPermit = runReportAndSendAsync("Building Permit", "Building", capId, reportParameters, "noreply@accela.com", bldContactEmail,"SS_PERMIT_ISSUANCE", emailParameters, "jaquino@accela.com",reportAttach);
    logDebug("Attaching Building Permit to " + capIDString + " : " + sendBuildingPermit)
    }
    */


    }
    else {
        logDebug("No GIS records found");
    }
    
 
}
    catch(err){
	logDebug("An error has occurred in CTRCA:PublicWorks/Street Cut/NA/NA: " + err.message);
	logDebug(err.stack);
}


function sendNotificationLocal(emailFrom, emailTo, emailCC, templateName, params, reportFile) {
	var itemCap = capId;

	if (arguments.length == 7)
		itemCap = arguments[6]; // use cap ID specified in args

	var id1 = itemCap.ID1;
	var id2 = itemCap.ID2;
	var id3 = itemCap.ID3;

	var capIDScriptModel = aa.cap.createCapIDScriptModel(id1, id2, id3);

	var result = null;
	if (isEmptyOrNull(emailFrom))
		emailFrom = null;
	if (isEmptyOrNull(emailCC))
		emailCC = null;

	result = aa.document.sendEmailAndSaveAsDocument(emailFrom, emailTo, emailCC, templateName, params, capIDScriptModel, reportFile);

	if (result.getSuccess()) {
		logDebug("Sent email successfully!");
		return true;
	} else {
		logDebug("Failed to send mail. - " + result.getErrorType() + " : " + result.getErrorMessage());
		return false;
	}
}


function getStandardChoiceArray(stdChoice) {
	var cntItems = 0;
	var stdChoiceArray = new Array();
	var bizDomScriptResult = aa.bizDomain.getBizDomain(stdChoice);
	if (bizDomScriptResult.getSuccess()) {
		var bizDomScriptObj = bizDomScriptResult.getOutput();
		if (bizDomScriptObj != null) {
			cntItems = bizDomScriptObj.size();
			logDebug("getStdChoiceArray: " + stdChoice + " size = " + cntItems);
			if (cntItems > 0) {
				var bizDomScriptItr = bizDomScriptObj.iterator();
				while (bizDomScriptItr.hasNext()) {
					var bizBomScriptItem = bizDomScriptItr.next();
					var stdChoiceArrayItem = new Array();
					stdChoiceArrayItem["value"] = bizBomScriptItem.getBizdomainValue();
					stdChoiceArrayItem["valueDesc"] = bizBomScriptItem.getDescription();
					stdChoiceArrayItem["active"] = bizBomScriptItem.getAuditStatus();
					stdChoiceArray.push(stdChoiceArrayItem);
				}
			}
		} else {
			logDebug("getStdChoiceArray: WARNING stdChoice not found - " + stdChoice);
		}

	}
	return stdChoiceArray;
}

function getContactParams4Notification2(params,conType) {
	// pass in a hashtable and it will add the additional parameters to the table
	// pass in contact type to retrieve

	contactArray = getContactArray();
	for(ca in contactArray) {
		thisContact = contactArray[ca];
		if (thisContact["contactType"] == conType) {
			logDebug("IN CONPARAM: " + conType);
			conType = conType.toLowerCase();
            var thisContactEmail = thisContact["email"];
			addParameter(params, "$$" + conType + "LastName$$", thisContact["lastName"]);
			addParameter(params, "$$" + conType + "FirstName$$", thisContact["firstName"]);
			addParameter(params, "$$" + conType + "MiddleName$$", thisContact["middleName"]);
			addParameter(params, "$$" + conType + "BusinesName$$", thisContact["businessName"]);
			addParameter(params, "$$" + conType + "ContactSeqNumber$$", thisContact["contactSeqNumber"]);
			addParameter(params, "$$" + conType + "$$", thisContact["contactType"]);
			addParameter(params, "$$" + conType + "Relation$$", thisContact["relation"]);
			addParameter(params, "$$" + conType + "Phone1$$", thisContact["phone1"]);
			addParameter(params, "$$" + conType + "Phone2$$", thisContact["phone2"]);
			addParameter(params, "$$" + conType + "Email$$", thisContact["email"]);
			addParameter(params, "$$" + conType + "City$$", thisContact["city"]);
			addParameter(params, "$$" + conType + "State$$", thisContact["state"]);
			addParameter(params, "$$" + conType + "Zip$$", thisContact["zip"]);
			addParameter(params, "$$" + conType + "Fax$$", thisContact["fax"]);
			addParameter(params, "$$" + conType + "Notes$$", thisContact["notes"]);
			addParameter(params, "$$" + conType + "FullName$$", thisContact["fullName"]);
		}
	}
	return params;	
}

function getACARecordParam4Notification2(params,acaUrl) {

	itemCap = (arguments.length == 3) ? arguments[2] : capId;

	addParameter(params, "$$acaRecordUrl$$", getACARecordURL2(acaUrl,itemCap));

	return params;	

}

function getACARecordURL2(acaUrl) {
	itemCap = (arguments.length == 2) ? arguments[1] : capId;
	var enableCustomWrapper = lookup("ACA_CONFIGS","ENABLE_CUSTOMIZATION_PER_PAGE");
	var acaRecordUrl = "";
	var id1 = itemCap.ID1;
 	var id2 = itemCap.ID2;
 	var id3 = itemCap.ID3;
 	var itemCapModel = aa.cap.getCap(itemCap).getOutput().getCapModel();

   	acaRecordUrl = acaUrl + "/urlrouting.ashx?type=1000";   
	acaRecordUrl += "&Module=" + itemCapModel.getModuleName();
	acaRecordUrl += "&capID1=" + id1 + "&capID2=" + id2 + "&capID3=" + id3;
	acaRecordUrl += "&agencyCode=" + aa.getServiceProviderCode();
	if(matches(enableCustomWrapper,"Yes","YES")) acaRecordUrl += "&FromACA=Y";

   	return acaRecordUrl;

} 

function getReporingInfoStandards4Notification(eParamsHash, rptInfoStdChoice) {

	var rptInfoStdArray = getStandardChoiceArray(rptInfoStdChoice);

	for (iSC in rptInfoStdArray) {
		if (rptInfoStdArray[iSC]["active"] == "A") {
			var scValue = String(rptInfoStdArray[iSC]["value"]);
			var scValueDesc = (rptInfoStdArray[iSC]["valueDesc"] != null) ? String(rptInfoStdArray[iSC]["valueDesc"]) : "";
			var parameterName = "";

			if (scValue.indexOf("$$") < 0)
				parameterName = "$$" + scValue.replace(/\s+/g, '') + "$$";
			else
				parameterName = scValue;

			addParameter(eParamsHash, parameterName, scValueDesc);
		}
	}

	return eParamsHash;
}

function runReportAndSendAsync(reportName, module, itemCap, reportParameters, emailFrom, emailTo,emailTemplate, emailParameters, emailCC, reportAttach) {
	var scriptName = "RUNREPORTANDSENDASYNC";
	var errorEmailTo = "jaquino@accela.com";
	var debugEmailTo = "jaquino@accela.com";
    var systemMailFrom = "noreply@accela.com";
    var vReportAttach = matches(reportAttach, "false", false) ? false : true;

	logDebug("Setting environment variables.");
	var envParameters = aa.util.newHashMap();
	envParameters.put("ReportName",reportName);
	envParameters.put("ReportParameters",reportParameters);
    envParameters.put("ReportAttach", vReportAttach);
	envParameters.put("Module",module);
	envParameters.put("CustomCapId",itemCap.getCustomID());
	envParameters.put("CapID",itemCap);
	envParameters.put("ReportUser",currentUserID);
	envParameters.put("ServProvCode",servProvCode);
	envParameters.put("EmailFrom",emailFrom);
	envParameters.put("EmailTo", emailTo);
	envParameters.put("EmailCC", emailCC);
	envParameters.put("EmailTemplate",emailTemplate);
	envParameters.put("EmailParameters",emailParameters);	
	envParameters.put("ErrorEmailTo",errorEmailTo);	
	envParameters.put("DebugEmailTo",debugEmailTo);
    envParameters.put("SystemMailFrom",systemMailFrom);

	aa.runAsyncScript(scriptName, envParameters);
    logDebug("(runReportAndSendAsync) Calling runAsyncScript for " + emailTemplate);
}