if (getAppSpecific("Check this box if you will be requesting a temporary permit") == "CHECKED") {
	updateFee("LPC_TEMP", "LPC", "APPLICATION", 1, "Y");
}
else {
        removeFee("LPC_TEMP", "LPC")
}