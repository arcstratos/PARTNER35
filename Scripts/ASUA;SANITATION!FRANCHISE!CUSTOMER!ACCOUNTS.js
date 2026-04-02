if (capStatus == "Inactive") {
   childArr = getChildren("Sanitation/Franchise/Customer/Service Address");
   if (childArr) {
      for (var index in childArr) {
          thisChildId = childArr[index];
          thisChildId = aa.cap.getCapID(thisChildId.getID1(), thisChildId.getID2(), thisChildId.getID3()).getOutput();
          updateAppStatus("Inactive", "", thisChildId);
      }
   }
}