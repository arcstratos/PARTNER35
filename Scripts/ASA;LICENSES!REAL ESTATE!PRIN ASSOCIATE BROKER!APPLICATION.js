try {
    var RealEstate_PrinAssociateBroker = new RealEstate_PrinAssociateBrokerObject(capId)
    RealEstate_PrinAssociateBroker.addProratedFees();

    if (!publicUser) {
		RealEstate_PrinAssociateBroker.applicationSubmit();
    }
}
catch (e) {
    logDebug("ERROR (ASA:LICENSES/REAL ESTATE/PRIN ASSOCIATE BROKER/APPLICATION: " + e)
    logDebug(e.stack)
}