try {
    if (publicUser) {
        if (matches(AInfo["No Employer Renewal"], "CHECKED", "YES", "Y", "yes") ) { 
            var licenseCapID = getParentCapID4Renewal(capId);
            RealEstate_NonPrinAssociateBroker = new RealEstate_NonPrinAssociateBrokerObject(licenseCapID);
            if (RealEstate_NonPrinAssociateBroker.hasEmployer()) {
                var EmployerToEmployee = new RealEstate_EmployerToEmployee_Interface(null, licenseCapID);
                EmployerToEmployee.employer_RemoveEmployee();
                EmployerToEmployee.employee_RemoveEmployer();
            }
            else {
                RealEstate_NonPrinAssociateBroker.noEmployerStatus();
            }
        }
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/NON PRIN ASSOCIATE BROKER/RENEWAL: " + e)
    logDebug(e.stack)
}