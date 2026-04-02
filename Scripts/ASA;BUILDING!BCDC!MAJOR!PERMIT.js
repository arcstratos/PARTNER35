if (AInfo["Total Project Cost"] >= 600001 && AInfo["Total Project Cost"] <= 10000000) {
	updateFee("BC02", "BCDC", "FINAL", AInfo["Total Project Cost"], "Y");
}

else{
    updateFee("BC01", "BCDC", "FINAL", AInfo["Total Project Cost"], "Y");
}