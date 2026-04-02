if (!publicUser) include("CTRCA:Building/*/*/*");

if (appMatch('Building/Commercial/New/NA') && AInfo["Total Building Area (Sq. Ft)"] > 0) {
	addFee("BLDGGEN09", "BLDG_GENERAL", "FINAL", AInfo["Total Building Area (Sq. Ft)"], "Y");
}