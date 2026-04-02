if (AInfo["Hood Fee Total"] > 0) {
	updateFee("MTR01", "PRK_ENCRCHMNT", "FINAL", AInfo["Hood Fee Total"], "Y");
}

if (AInfo["Fee"] > 0) {
	updateFee("MTR02", "PRK_ENCRCHMNT", "FINAL", AInfo["Fee"], "Y");
}