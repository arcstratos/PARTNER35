//CTRCA:SANITATION/FRANCHISE/*/*
if(publicUser){

   var capTypeArray = cap.getCapType().toString().split("/");
   if (capTypeArray[2] == "Reporting")
   {
      var managementAltID = getAppSpecific("Parent Id")
      if(managementAltID != null)
      {
         var managementCAPID = aa.cap.getCapID(managementAltID).getOutput();
         addParent(managementCAPID);
      }
   }

   include("UPDATE_ALT_ID_FROM_PARENT");
}