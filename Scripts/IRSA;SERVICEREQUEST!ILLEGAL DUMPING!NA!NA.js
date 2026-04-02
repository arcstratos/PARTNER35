if (inspType == 'Initial Investigation' && inspResult == 'In Violation') {
	scheduleInspection('Follow-Up Investigation', 5, 'BOAKLEY');
	addFee("BLDGGEN05", "BLDG_GENERAL", "FINAL", 1, "Y");
}