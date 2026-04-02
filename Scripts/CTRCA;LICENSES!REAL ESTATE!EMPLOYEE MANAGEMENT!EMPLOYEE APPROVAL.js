
try {
    if (publicUser) {
        RealEstate_Approval = new RealEstate_ApprovalObject(capId)
        
        if (AInfo["Confirmation of Employment"] == "Approved") {
            RealEstate_Approval.completedApproved()
        }
        else {
            RealEstate_Approval.completedDenied()
        }
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/EMPLOYEE MANAGEMENT/APPROVAL): " + e)
    logDebug(e.stack)
}
