//WTUA:SANITATION/FACILITIES/REPORTING/*

// Script 146-6 Auto close the Closed or Close task when all other tasks are completed
aryActiveTasks = getAllActiveTasks()
if(getAllActiveTasks() != false){		
	if(aryActiveTasks.length == 1 && aryActiveTasks[0] == "Closed"){
		closeTask("Closed","Closed","","");
	}
	if(aryActiveTasks.length == 1 && aryActiveTasks[0] == "Close"){
		closeTask("Close","Closed","","");
	}
}

//Workflow config correction
if (wfTask == "Report Intake") {
	if (wfStatus == "C&D Facility") {
		closeTask("Special Occurrences Review");
		closeTask("Diversion Tonnage Review");
	} else {
		if (wfStatus == "recycLA Facility") {
			closeTask("CD Review");
		}
	}
}
