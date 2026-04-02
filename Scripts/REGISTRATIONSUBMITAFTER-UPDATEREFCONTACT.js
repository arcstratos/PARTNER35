var debug = "";
logDebug = function(str) {aa.print(str); debug += str+"\n"};

var params = aa.env.getParamValues();
var keys =  params.keys();
var key = null;
while(keys.hasMoreElements()) {
    try{
        key = keys.nextElement();
        eval("var " + key + " = aa.env.getValue(\"" + key + "\");");
        logDebug("Loaded Env Variable: " + key + " = " + aa.env.getValue(key));
    }
    catch (err) {
        logDebug("Error Loading var " + key);
    } 
}

try {
	var newEmail = PublicUserModel.getEmail(); //Public User email
	contractorPeopleBiz = aa.proxyInvoker.newInstance("com.accela.pa.people.ContractorPeopleBusiness").getOutput();
	userList = aa.util.newArrayList();
	userList.add(PublicUserModel.getUserSeqNum());
	peopleList = contractorPeopleBiz.getContractorPeopleListByUserSeqNBR(aa.getServiceProviderCode(), userList);
	var refContactList = (peopleList != null) ? peopleList.toArray() : [];


	for (var c in refContactList) {
        refContactEmail = ""+refContactList[c].getEmail()
        if (refContactEmail == "" || refContactEmail == "null") {
            logDebug("** Setting email: " + newEmail + ", to ref contact: "+refContactList[c]);
            refContactList[c].setEmail(newEmail);
            aa.people.editPeople(refContactList[c]);
        }
	}
}
catch (e) {
	logDebug("ERROR: " + e);
}
