//WTUA:LICENSES/LIQUOR/*/RENEWAL 
//Auto schedule the follow up Business License Inspection

if (wfTask.equals("License Issuance") && wfStatus.equals("Renewed"))   {
    scheduleInspection("Follow Up Business License Inspection", 365,null,null,"Follow Up Business License Inspection auto-scheduled 1 year after task is completed");
}
