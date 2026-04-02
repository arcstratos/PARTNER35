try {
    if (!publicUser) {
        RealEstate_BrokerIndividual = new RealEstate_BrokerIndividualObject(capId)
		RealEstate_BrokerIndividual.applicationSubmit();
    }
}
catch (e) {
    logDebug("ERROR (ASA:LICENSES/REAL ESTATE/BROKER INDIVIDUAL/APPLICATION: " + e)
    logDebug(e.stack)
}