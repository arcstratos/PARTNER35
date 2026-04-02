try {
    var RealEstate_PrinAssociateBroker = new RealEstate_PrinAssociateBrokerObject(capId);
    var exisitngPrinABroker = RealEstate_PrinAssociateBroker.getExistingPrinABrokerAtSameCompany(AInfo["Broker Application Number"], AInfo["Broker License Number"]);

    if (exisitngPrinABroker != null) {
      var bureauContactPhone = lookup("Reporting Information Standards","Bureau Contact Phone");
      showMessage = true;
      showDebug = false;
      cancel = true;
      comment("The following license or application number is already associated with this account and you cannot submit additional Principal Associate Broker applications for this Broker Company. Please contact the Bureau of Professional Licensing at " + bureauContactPhone + " if you have any questions. Related License or Application Number: " + exisitngPrinABroker);
    }
}
catch (e) {
    logDebug("ERROR (ASB:LICENSES/REAL ESTATE/PRIN ASSOCIATE BROKER/APPLICATION: " + e)
    logDebug(e.stack)
}