//JA 04.10.2023 - add license fees based on custom field values

try {
    
var prorate = AInfo["Prorate"];
var offSale = AInfo["Off Sale License"];
var offSaleMalt = AInfo["Off Sale Malt Liquor License"];
var cigarette = AInfo["Cigarette"];
    

if (prorate == "Yes") {
    logDebug("Prorated application");
    if(offSale != null) {
        updateFee("LIQ_004","STP_OFFSALE_LIQ","FINAL",1,"Y"); 
        updateFee("LIQ_001","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    if(offSaleMalt != null) {
        updateFee("LIQ_005","STP_OFFSALE_LIQ","FINAL",1,"Y");               updateFee("LIQ_002","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    if(cigarette != null)   {
        updateFee("LIQ_006","STP_OFFSALE_LIQ","FINAL",1,"Y");
        updateFee("LIQ_003","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    }

    else {
    logDebug("Regular rate application");
    if(offSale != null) {
        updateFee("LIQ_001","STP_OFFSALE_LIQ","FINAL",1,"Y");
        updateFee("LIQ_004","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    if(offSaleMalt != null) {
        updateFee("LIQ_002","STP_OFFSALE_LIQ","FINAL",1,"Y");
        updateFee("LIQ_005","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    if(cigarette != null)   {
        updateFee("LIQ_003","STP_OFFSALE_LIQ","FINAL",1,"Y");
        updateFee("LIQ_006","STP_OFFSALE_LIQ","FINAL",0,"Y"); 
        }
    }
    
}

catch (err){
    	logDebug("An error has occurred in ASA:Licenses/Liquor/Off License/Application: failed to add license fees" + err.message);
}



