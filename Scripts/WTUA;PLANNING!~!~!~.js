if (wfTask == "Planning Board Hearing" && wfStatus == "Denied")
  {
    editTaskDueDate("Appeal", dateAdd(wfDateMMDDYYYY, 10));
  }

if (wfTask == "Case Complete" && wfStatus == "Closed - Approved w/ Conditions")
  {
    addAppCondition("Gen-Obtain Permits","Applied","Gen-Obtain Permits","Gen-Obtain Permits","Notice");
  }