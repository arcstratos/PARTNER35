//cancel = true; showMessage = true; logMessage("Applicant = " + ApplicantId);
logDebug("Applicant = " + ApplicantId);
logDebug("ContactList size = " + ContactList.size());
if (ApplicantId != null && ApplicantId != "") {
   relRecs = getRelatedRecordIDs(ApplicantId);
 //  if (relRecs != "") {
  //     showMessage = true; cancel = true; logMessage("Applicant already has application :" + relRecs);
  // }
}