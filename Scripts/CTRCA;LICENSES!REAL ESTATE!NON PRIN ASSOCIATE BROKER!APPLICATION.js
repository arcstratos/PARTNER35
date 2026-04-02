try {
    if (publicUser) {
        RealEstate_NonPrinAssociateBroker = new RealEstate_NonPrinAssociateBrokerObject(capId)
		RealEstate_NonPrinAssociateBroker.applicationSubmit();
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/NON PRIN ASSOCIATE BROKER/APPLICATION: " + e)
    logDebug(e.stack)
}