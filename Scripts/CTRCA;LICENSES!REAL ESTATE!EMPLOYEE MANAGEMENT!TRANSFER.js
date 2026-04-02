
try {
    if (publicUser) {
        RealEstate_Transfer = new RealEstate_TransferObject(capId);

        var employeeCapId = parentCapId;
        var useAppSpecificGroupName_orig = useAppSpecificGroupName;
        useAppSpecificGroupName = true;
        var employerCapId = aa.cap.getCapID(""+getAppSpecific("NEW EMPLOYING BROKER.Broker License Number")).getOutput();
        useAppSpecificGroupName = useAppSpecificGroupName_orig;
        
        RealEstate_Transfer.submitTransfer(employeeCapId, employerCapId);
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/EMPLOYEE MANAGEMENT/TRANSFER): " + e)
    logDebug(e.stack)
}