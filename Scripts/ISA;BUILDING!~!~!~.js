var inspCorrectionCount = checkInspectionResultCount(inspType,"Correction Required");
var inspFailedCount = checkInspectionResultCount(inspType,"Failed");
var inspResCount = inspCorrectionCount+inspFailedCount;
logDebug("Framing Inspections needing correction: " + inspResCount);



if (inspResCount > 1)   {
    updateFee("BLDGGEN05","BLDG_GENERAL","FINAL",1,"Y"); 
    }