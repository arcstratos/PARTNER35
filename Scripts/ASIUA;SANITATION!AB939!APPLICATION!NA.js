//ASIUA;Sanitation!AB939!Application!NA
if(matches(currentUserID, "GHESS")) {
	//var targetPeoples = getContactObjs(capId,"Hauler");
	//aa.print("targetPeoples = " + targetPeoples);
	//editAppSpecific("Affidavit","CHECKED");

}


/* 	id-53: Scr: DecalTable 
	lwacht
If
	1. The custom field "Decal Number Start" is not null
	2. The custom field "# of trucks" is not null
	3. The custom list "AB939 Decals" has no rows
Then(Action) 
	1. Add to the custom list "AB939 Decals" the number of rows: "Decal Number Start" + "# of trucks".
	2.  Begining with the number "Decal Number Start" in the first row, populate the column "Decal Number" in each new row with the next number.
 */
 /* There is no Decal table currently assigned to this record type, commenting out code - ghess 1/31/18
 try{
	 if(AB939DECALS.length<1 && !matches(AInfo["Number of Trucks"],null,"","undefined") &&!matches(AInfo["Decal Number Start"],null,"","undefined") ){
		 var tblDecals = [];
		 var ttlRows = parseInt(AInfo["Number of Trucks"]);
		 for(x=0;x<ttlRows;x++){
			 var rowDecals = [];
			 var decNbr = parseInt(AInfo["Decal Number Start"])+x;
			 rowDecals["Decal Number"]=String(decNbr); 
			 rowDecals["Decal Number"].readOnly="N"; 
			 tblDecals.push(rowDecals);
		 }
		addASITable("AB939 DECALS",tblDecals);
	}

}catch(err){
    logDebug("A JavaScript Error occurred:  ASIUA:Sanitation/AB939/Application/NA: ID-53 " + err.message);
	logDebug(err.stack);
}
*/