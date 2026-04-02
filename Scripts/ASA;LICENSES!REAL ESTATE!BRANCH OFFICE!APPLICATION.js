try {
    var parentCapId = getParentByCapId(capId);
    RealEstate_BranchOffice = new RealEstate_BranchOfficeObject(capId)
    RealEstate_BranchOffice.addProratedFees(parentCapId)
    if (!publicUser) {
		RealEstate_BranchOffice.applicationSubmit(parentCapId);
    }
}
catch (e) {
    logDebug("ERROR (ASA:LICENSES/REAL ESTATE/BRANCH OFFICE/APPLICATION: " + e)
    logDebug(e.stack)
}