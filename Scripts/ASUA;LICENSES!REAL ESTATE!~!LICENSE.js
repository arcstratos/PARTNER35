try {
    if (matches(appStatus, "Suspended", "Revoked")) {
        if (appMatch("Licenses/Real Estate/Broker Company/License")) {
            var RealEstate_BrokerCompany = new RealEstate_BrokerCompanyObject(capId);
            RealEstate_BrokerCompany.applyEnforcementAction();
        }
        
        else if (appMatch("Licenses/Real Estate/Broker Individual/License")) {
            var RealEstate_BrokerIndividual = new RealEstate_BrokerIndividualObject(capId);
            RealEstate_BrokerIndividual.applyEnforcementAction();
        }
    }
}
catch (e) {
    logDebug("ERROR (ASUA:LICENSES/REAL ESTATE/~/LICENSE: " + e)
    logDebug(e.stack)
}