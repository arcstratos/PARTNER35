//Update key dates fields based on City Planning Commission date

try{
var cityPlnComm = AInfo["City Planning Commission"];

if (cityPlnComm !=null && !"".equals(cityPlnComm))  {
    logDebug("City Planning Commission is populated");
    editAppSpecific("Initiate Construction Permits",dateAdd(cityPlnComm,5));
    editAppSpecific("City Attorney",dateAdd(cityPlnComm,-5));
    editAppSpecific("Department Reviews",dateAdd(cityPlnComm,-10));
    editAppSpecific("Zoning Verification",dateAdd(cityPlnComm,-15));
    //editAppSpecific("City Council",dateAdd(cityPlnComm,5));
}

else {
    logDebug("City Planning Commission is not populated");
}   
    
}

catch (err){
    	logDebug("An error has occurred in ASIUA:Planning/Legal Building Site Plan/NA/NA: failed to update key dates" + err.message);
}