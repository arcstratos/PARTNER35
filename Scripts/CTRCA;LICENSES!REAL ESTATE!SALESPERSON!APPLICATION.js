
try {
    if (publicUser) {
        RealEstate_Salesperson = new RealEstate_SalespersonObject(capId);
        RealEstate_Salesperson.applicationSubmit();
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/SALESPERSON/APPLICATION: " + e)
    logDebug(e.stack)
}