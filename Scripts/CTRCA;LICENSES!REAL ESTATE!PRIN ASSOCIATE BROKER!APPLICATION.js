try {
    if (publicUser) {
        RealEstate_PrinAssociateBroker = new RealEstate_PrinAssociateBrokerObject(capId)
		RealEstate_PrinAssociateBroker.applicationSubmit();
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/PRIN ASSOCIATE BROKER/APPLICATION: " + e)
    logDebug(e.stack)
}