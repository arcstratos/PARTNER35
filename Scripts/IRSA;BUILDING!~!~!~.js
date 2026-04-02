if (inspType == 'Progress Check' && inspResult == 'Passed') {
	scheduleInspection('Progress Check', 365, 'AIRKULLA');
}

if (inspType == 'Footing and Foundation Inspection' && inspResult == 'Failed') {
	scheduleInspection('Footing and Foundation Inspection', 5, 'AIRKULLA');
	addFee("BLDGGEN05", "BLDG_GENERAL", "FINAL", 1, "Y");
}

if (appMatch('Building/Residential/New/NA') && inspType == 'Tree Preservation' && inspResult == 'Passed') {
	closeTask('Inspection', 'Final Inspection Complete');
	activateTask('Certificate of Occupancy');
}