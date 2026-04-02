//doConfigurableScriptActions();
//showMessage = true; 
//showDebug = true;


if (appMatch('Planning/Rezoning/NA/NA') && (AInfo["Total Land Area (acres)"] > 0 && AInfo["Total Land Area (acres)"] < 4.99)) {
	addFee("PLNGREZONE06", "PLNG_REZONE", "FINAL", 1, "Y");
}

if (appMatch('Planning/Rezoning/NA/NA') && (AInfo["Total Land Area (acres)"] > 5 && AInfo["Total Land Area (acres)"] < 24.99)) {
	addFee("PLNGREZONE07", "PLNG_REZONE", "FINAL", 1, "Y");
}

if (appMatch('Planning/Rezoning/NA/NA') && (AInfo["Total Land Area (acres)"] > 25)) {
	addFee("PLNGREZONE08", "PLNG_REZONE", "FINAL", 1, "Y");
}
//if(appMatch('Planning/Site Plan/Major/NA')) {
	//addFee("ENF-20", "ENF_GENERAL", "FINAL", 1, "Y");
//}

//if(appMatch('Enforcement/Incident/Abatement/Noise Nuisance')) {
	//addFee("ENF-30", "ENF_GENERAL", "FINAL", 1, "Y");
//}

//if(appMatch('PublicWorks/Fire Hydrant/Contractor Use/Permit')) {
	//addFee("PWHYD08", "PW_HYD_USE", "FINAL", AInfo["Total Days of Use"] , "Y");
//}