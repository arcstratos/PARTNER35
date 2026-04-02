try {
    if (publicUser) {
        RealEstate_BranchOffice = new RealEstate_BranchOfficeObject(capId)
		RealEstate_BranchOffice.applicationSubmit(parentCapId);
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/BRANCH OFFICE/APPLICATION: " + e)
    logDebug(e.stack)
}