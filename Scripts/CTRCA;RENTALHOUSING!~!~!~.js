if (appMatch('RentalHousing/Registration/Application/NA')) {
	closeTask("Intake", "Accepted", "", "");
	closeTask("Review", "Approved", "", "");
        updateAppStatus("Active", "");
}

if (appMatch('RentalHousing/Licenses/Short Term/Application')) {
	editAppName("STR - CARLOTTA AVE");
}

if (appMatch('RentalHousing/Licenses/Short Term/WH Application')) {
	editAppName("STR Whole House");
}