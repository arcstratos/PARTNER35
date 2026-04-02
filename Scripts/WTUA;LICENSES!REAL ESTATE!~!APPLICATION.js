try {
	if (appMatch("Licenses/Real Estate/Non Prin Associate Broker/Application")) {
		if (wfTask == "Examination Status" && wfStatus == "Passed") {		
			RealEstate_NonPrinAssociateBroker = new RealEstate_NonPrinAssociateBrokerObject(capId)
			RealEstate_NonPrinAssociateBroker.notifySubmitTransfer();
		}
	}

	/*else if (appMatch("Licenses/Real Estate/Prin Associate Broker/Application")) {
		if (wfTask == "Examination Status" && wfStatus == "Passed") {		
			RealEstate_PrinAssociateBroker = new RealEstate_PrinAssociateBrokerObject(capId)
			RealEstate_PrinAssociateBroker.notifySubmitTransfer();
		}
	}*/

	else if (appMatch("Licenses/Real Estate/Salesperson/Application")) {
		if (wfTask == "Examination Status" && wfStatus == "Passed") {		
			RealEstate_Salesperson = new RealEstate_SalespersonObject(capId)
			RealEstate_Salesperson.notifySubmitTransfer();
		}
	}
}
catch(err) {
	logDebug("ERROR: WTUA:LICENSES/REAL ESTATE/*/APPLICATION: " + err);
}