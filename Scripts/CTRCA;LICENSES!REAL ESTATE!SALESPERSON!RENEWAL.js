try {
    if (publicUser) {
        if (matches(AInfo["No Employer Renewal"], "CHECKED", "YES", "Y", "yes") ) { 
            var licenseCapID = getParentCapID4Renewal(capId);
            RealEstate_Salesperson = new RealEstate_SalespersonObject(licenseCapID);
		    if (RealEstate_Salesperson.hasEmployer()) {
                var EmployerToEmployee = new RealEstate_EmployerToEmployee_Interface(null, licenseCapID);
                EmployerToEmployee.employer_RemoveEmployee();
                EmployerToEmployee.employee_RemoveEmployer();
            }
            else {
                RealEstate_Salesperson.noEmployerStatus();
            }
        }
    }
}
catch (e) {
    logDebug("ERROR (CTRCA:LICENSES/REAL ESTATE/SALESPERSON/RENEWAL: " + e)
    logDebug(e.stack)
}