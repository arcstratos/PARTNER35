if (appMatch('Licenses/Animal/*/*') && expStatus == "About to Expire") {
	scheduleInspection('Initial Investigation', 60, 'PJONES');
}