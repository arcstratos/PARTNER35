//WTUA:SANITATION/FRANCHISE/REPORTING/*
// 12/06/2019
logDebug("Franchise Report Diversion tasks open = " + countActiveTasks("FRA_RPT_DIV"));
logDebug("Franchise Report Contract tasks open = " + countActiveTasks("FRA_RPT_CON"));
if (isTaskActive("Closed") && (countActiveTasks("FRA_RPT_DIV") > 1 || countActiveTasks("FRA_RPT_CON") > 1)) 
{
	deactivateTask("Closed");
}
