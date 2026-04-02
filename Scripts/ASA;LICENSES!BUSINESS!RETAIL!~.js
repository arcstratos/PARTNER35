var employeeCount = AInfo["Employees"];

if (employeeCount == 1) {
    updateFee("CHICO01", "CHICO_BUS_LIC", "FINAL", employeeCount, "Y");
    removeFee("CHICO02","FINAL");
    removeFee("CHICO03","FINAL");
} else if (employeeCount > 1 && employeeCount <= 25) {
    updateFee("CHICO02", "CHICO_BUS_LIC", "FINAL", employeeCount, "Y");
    removeFee("CHICO01","FINAL");
    removeFee("CHICO03","FINAL");
} else if (employeeCount > 25) {
    updateFee("CHICO03", "CHICO_BUS_LIC", "FINAL", employeeCount, "Y");
    removeFee("CHICO02","FINAL");
    removeFee("CHICO01","FINAL");
} else {
    logDebug("No employees entered so no business license tax fee can be calculated");
}

var dpbiaTaxDue = AInfo["DPBIA Tax Due"];

if (dpbiaTaxDue != null && dpbiaTaxDue > 0) {
    updateFee("CHICO04","CHICO_BUS_LIC","FINAL",dpbiaTaxDue,"Y")
}
