if ((documentModelArray.size() > 0)) {
    for (var index = 0; index < documentModelArray.size(); index++) {
        //Chek document category
        if (documentModelArray.get(index).getDocCategory() == "Plans") {
            // Edit condition to Condition met
            var comment = "Updated by DUA event, uploaded Safety Plans and editing condition";

            //removeCapCondition("Fire", "Fire Life Safety Plan Required");
            editCapConditionStatus("Fire", "Fire Life Safety Plan Required","Condition Met","Not Applied");
           
        }
    }
}
