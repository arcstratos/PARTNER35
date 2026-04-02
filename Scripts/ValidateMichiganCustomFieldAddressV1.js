/*------------------------------------------------------------------------------------------------------/
| Program : ValidateMichiganAddress.js
| Event   : Expression on Address Portlet
|
| Developed By: Jason Plaisted - Accela - Customer Success Manager
|
| Usage   : An expression script that will use the State of Michigan REST Service to cleanse addresses and 
|			breaks them up into components for crating Reference Addresses.
|
| Requires: Accela Automation 7.2FP4 or above, as it needs the updated JavaScript engine.

|			Example Calls:
| http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/geocodeAddress/?a={ADDRESS}&ma={MATCHALL}&tk={TOKEN}
| http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/geocode/?s={STREET}&c={CITY}&z={ZIPCODE}&tk={TOKEN}
| http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/stdStreet/?st={STREET}
| 
| Function: Passes the Address, City, State, and Zip to the State of Michigan REST Service
|			Populates the cleansed component values from the result
|
| Version: 	1 - Initialay developed to return address information
|			2 - Added checking for outside jouristiction for 4 permit types
|			3 - Added functionality to check differect services based on either addressLine1 or address components
|			7 - Disabled Jurisdiction Validation - Lines 247 through 313
/------------------------------------------------------------------------------------------------------*/
var br = "<BR>";
var aa = expression.getScriptRoot();
// obtain a token key:
var apiToken ="&tk=" + aa.bizDomain.getBizDomainByValue("INTERFACE","MI_GEOCODE_SERVICE_TOKEN").getOutput().getDescription();
// Example: http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/stdStreet/?st=430+W+Allegan+St
var standardizeStreetURL = aa.bizDomain.getBizDomainByValue("INTERFACE","MI_STANDARDIZE_STREET_SERVICE_URL").getOutput().getDescription(); 
// "http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/stdStreet/?st=";
var validationServiceURL = aa.bizDomain.getBizDomainByValue("INTERFACE","MI_GEOCODE_SERVICE_URL").getOutput().getDescription(); 
//"http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/geocodeAddress/?";


eval(getScriptText("INCLUDES_EXPRESSIONS")); function getScriptText(vScriptName){ vScriptName = vScriptName.toUpperCase(); var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput(); var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(),vScriptName,"ADMIN"); return emseScript.getScriptText() + ""; }  var debug=""; debug=getMessageStyle();
var showDebug=true;

var vFormMessage;

var servProvCode=expression.getValue("$$servProvCode$$").value;
var appTypeResult=expression.getValue("CAP::capType");
var appTypeString=appTypeResult.value;
var appTypeArray=appTypeString.split("/");

var validationLogic;
var result;
var outsideJuristiction=true;
var useStreetComponents=false;

var validateFlag = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::Validated");
var capType = expression.getValue("CAP::capType");
var thisForm = expression.getValue("ASI::FORM")

var expAddressLine1 = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::Address Line 1");
var expAddressLine2 = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::Address Line 2");
var expAddressLine3 = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::Address Line 3");
var expCity = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::City");
var expState = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::State");
var expZip = expression.getValue("ASI::MAILING ADDRESS MODIFICATION::ZIP Code");



	var urlAddress = ""; 	// For use with full address search
	var urlStreet = "s="; 	// For use with component address search
	var urlCity = "";
	var urlState = "";
	var urlZip = "";
	/* 
	if (!isEmpty(expHouseNumberStart.getValue()))
		urlStreet += expHouseNumberStart.getValue();
	if (!isEmpty(expStreetDirection.getValue()))
		urlStreet += "+" + expStreetDirection.getValue();
	if (!isEmpty(expStreetName.getValue()))
		urlStreet += "+" + expStreetName.getValue().replace(" ",'+');
	if (!isEmpty(expStreetType.getValue()))
		urlStreet += "+" + expStreetType.getValue()
	if (!isEmpty(expStreetSuffixDirection.getValue()))
		urlStreet += "+" + expStreetSuffixDirection.getValue() 
	*/
	if (!isEmpty(expAddressLine1.getValue()))
		urlAddress += "" + expAddressLine1.getValue().replace(" ",'+');
	if (!isEmpty(expCity.getValue()))
		urlCity += "" + expCity.getValue().replace(" ",'+'); 
	if (!isEmpty(expState.getValue()))
		urlState += "" + expState.getValue();
	if (!isEmpty(expZip.getValue()))
		urlZip += "" + expZip.getValue();
	// if(!isEmpty(expHouseNumberStart.getValue()) && !isEmpty(expStreetName.getValue())){
		// useStreetComponents=true
	// } 

	try {
		if (useStreetComponents){
			validationServiceURL = "http://www.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/geocode/?";
			var cityPrefix = "&c=";
			var zipPrefix = "&z=";
			result = aa.util.httpPost(validationServiceURL + urlStreet + cityPrefix + urlCity + zipPrefix + urlZip + apiToken,"");
			//expression.addMessage("URL: " + validationServiceURL + urlStreet + cityPrefix + urlCity + zipPrefix + urlZip + apiToken);
		} 
		else{
			
			// var validationServiceURL = "http://webuat.mcgi.state.mi.us/ws_csstp/gis_services.svc/rest/geocodeAddress/?"

			var matchCandidates = "&ma=TRUE";
			var urlFullAddress = "a=" + urlAddress;
			if(!isEmpty(urlCity)) urlFullAddress += "+" + urlCity;
			if(!isEmpty(urlState)) urlFullAddress += "+" + urlState;
			if(!isEmpty(urlZip)) urlFullAddress += "+" + urlZip;
			result = aa.util.httpPost(validationServiceURL + urlFullAddress + matchCandidates + apiToken,"");
			//expression.addMessage("URL: " + validationServiceURL + urlFullAddress + matchCandidates + apiToken);
			
		}
		
		
		if (result.getSuccess()) {
	
		//expression.addMessage("Result: " + result.getOutput());
		
		var jsonArry = JSON.parse(result.getOutput());
		var jsonArryObject;
		if (useStreetComponents){
			jsonArryObject = jsonArry.geocodeResult[0];
			
			if(jsonArry.geocodeResult.length > 1){
				vFormMessage += notice("WARNING: " + jsonArry.geocodeResult.length + " Address Results Returned. The first address returned was used, please check your address and make any corrections before submitting","warning");
				for(iAdd in jsonArry.geocodeResult){
					var jsonArryObjectLoop = jsonArry.geocodeResult[iAdd];
					var count = parseInt(iAdd) + 1;
					vFormMessage += notice("Address (" + count + ") : " + jsonArryObjectLoop.Address + " " + jsonArryObjectLoop.City + ", " + jsonArryObjectLoop.State + " " + jsonArryObjectLoop.ZipCode,"warning");
				}
			}
		}
		else {
			
			if(jsonArry.geocodeAddressResult.length > 1){
				vFormMessage += notice("WARNING: " + jsonArry.geocodeAddressResult.length + " Address Results Returned. The first address returned was used, please check your address and make any corrections before submitting","warning");
				for(iAdd in jsonArry.geocodeAddressResult){
					var jsonArryObjectLoop = jsonArry.geocodeAddressResult[iAdd];
					var count = parseInt(iAdd) + 1;
					vFormMessage += notice("Address (" + count + ") : " + jsonArryObjectLoop.Address + " " + jsonArryObjectLoop.City + ", " + jsonArryObjectLoop.State + " " + jsonArryObjectLoop.ZipCode,"warning");
				}
			}
			jsonArryObject = jsonArry.geocodeAddressResult[0];
		}

		if(!isEmpty(jsonArryObject)){
		var vAddressLine1 = jsonArryObject.Address;
		var	vCity = jsonArryObject.City;
		var vState = jsonArryObject.State;
		var vZipCode = jsonArryObject.ZipCode;
		var vCounty
		var vNeighboorhood
		var vSchoolDistrict
		
		if(!isEmpty(jsonArryObject.MatchInfo)){
			vCounty = jsonArryObject.MatchInfo["County"].Name
			vNeighboorhood = jsonArryObject.MatchInfo["Mcd"].Name
			vSchoolDistrict = jsonArryObject.MatchInfo["School"].Name
		}
		var vXCoord = jsonArryObject.Latitude
		var vYCoord = jsonArryObject.Longitude
		var vQuality = jsonArryObject.MatchQuality;
		var vMatchNote = jsonArryObject.MatchNote;

				if(!isEmpty(vAddressLine1)){
					// We will now attempt to get address components

					expAddressLine1.setValue(vAddressLine1);
					expression.setReturn(expAddressLine1);
					// expression.addMessage("URL: " + standardizeStreetURL + vAddressLine1.replace(/\s/g,'+'));
					var addressResult = aa.util.httpPost(standardizeStreetURL + vAddressLine1.replace(/\s/g,'+'),"");
					// expression.addMessage("Result: " + addressResult.getOutput());
					if (addressResult.getSuccess()) {
						var jsonAddressArry = JSON.parse(addressResult.getOutput());
						var vHouseNumber = jsonAddressArry.standardizeStreetResult.HouseNumber;
						var vPrefixDirection = jsonAddressArry.standardizeStreetResult.PrefixDirection;
						var vStreetName = jsonAddressArry.standardizeStreetResult.StreetName;
						var vStreetType = jsonAddressArry.standardizeStreetResult.StreetType;
						var vSuffixDirection = jsonAddressArry.standardizeStreetResult.SuffixDirection;
						/* 
						if (!isEmpty(vHouseNumber)) {
							expHouseNumberStart.setValue(parseInt(vHouseNumber));
							expression.setReturn(expHouseNumberStart);
						}
						if (!isEmpty(vPrefixDirection)){
							expStreetDirection.setValue(vPrefixDirection);
							expression.setReturn(expStreetDirection);
						}
						if (!isEmpty(vStreetName)){
							expStreetName.setValue(vStreetName);
							expression.setReturn(expStreetName);
						}
						if (!isEmpty(vStreetType)){
							//objectExplore(expStreetType);
							expStreetType.setValue(vStreetType);
							expression.setReturn(expStreetType);
						}
						if (!isEmpty(vSuffixDirection != "")){
							//expression.addMessage("expStreetSuffixDirection: " + objectExplore(expStreetSuffixDirection));
							expStreetSuffixDirection.setValue(vSuffixDirection.toString());
							expression.setReturn(expStreetSuffixDirection);
						}
						 */	
						
					}
				}
				if(!isEmpty(vCity)){
					expCity.setValue(vCity);
					expression.setReturn(expCity);
				}
				if(!isEmpty(vState)){
					expState.setValue(vState);
					expression.setReturn(expState);
				}
				if(!isEmpty(vZipCode)){
					expZip.setValue(vZipCode);
					expression.setReturn(expZip);
				}
				
				//fullAddress.setValue(jsonArry[0]["delivery_line_1"] + " " + jsonArry[0]["last_line"]);
				//expression.setReturn(fullAddress);
				/* 
				if(!isEmpty(vXCoord) && !isEmpty(vYCoord)){
					xCoord.setValue(vXCoord);
					yCoord.setValue(vYCoord);
					expression.setReturn(xCoord);
					expression.setReturn(yCoord);
				}
				*/
				if(vQuality.equals("Good"))
					validateFlag.setValue("CHECKED");
				else
					validateFlag.setValue("UNCHECKED");				
				
				expression.setReturn(validateFlag);
								
				vFormMessage += notice("Address Validated - " + vMatchNote,"success");
				thisForm.message=vFormMessage;
				expression.setReturn(thisForm);
				
			}
			else{
				logDebug("Could not validate the address - More information required ", "error");
			}
		}
	} 
catch (err) {
	logDebug("ERROR: Could not validate the contact address due to " + err, "error");
	// ignore the error
}

/*------------------------------------------------------------------------------------------------------/
| <===========External Functions (used by Action entries)
/------------------------------------------------------------------------------------------------------*/

function getScriptText(vScriptName){                
	vScriptName = vScriptName.toUpperCase();                
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(),vScriptName,"ADMIN");
	//var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(),vScriptName);
	return emseScript.getScriptText() + "";
}

function matches(eVal, argList) {
	for (var i = 1; i < arguments.length; i++) {
		if (arguments[i] == eVal) {
			return true;
		}
	}
	return false;
} 

/** ************************************************************************************** 
*  checks for undefined or null or empty strings
*/
function isEmpty(pVariable) {
	if (pVariable === undefined || pVariable == null || pVariable == "") {
		return true;
	} else {
		return false;
	}
}

function objectExplore(objExplore){
var objectInfo;
objectInfo += "Object: " + objExplore.getClass() + br; 

objectInfo += "Methods:" + br
for (x in objExplore) {
	if (typeof(objExplore[x]) == "function") 
		objectInfo += "   " + x + br;
}

objectInfo += br;
objectInfo += "Properties:" + br;
for (x in objExplore) {
	if (typeof(objExplore[x]) != "function") 
		objectInfo += "   " + x + " = " + objExplore[x] + br;
}
return objectInfo;
}