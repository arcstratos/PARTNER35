/*------------------------------------------------------------------------------------------------------/
| Program		: PHRM_PICRR_ONCHANGE_BUSINESS_LICENSE_NUMBER.js
| Event			: OnChange for Business License Number ASI
| SMS			: PRJAUT-2018-00941 - Pharmacist In Charge - Pharmacy US#4
| Created by	: Alaa Altarai
| Created at	: 02/11/2019
/------------------------------------------------------------------------------------------------------*/
var aa = expression.getScriptRoot();

eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));

function getScriptText(vScriptName) {
	var servProvCode = aa.getServiceProviderCode();
	if (arguments.length > 1)
		servProvCode = arguments[1]; // use different serv prov code
	vScriptName = vScriptName.toUpperCase();
	var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
	try {
		var emseScript = emseBiz.getScriptByPK(servProvCode, vScriptName, "ADMIN");
		return emseScript.getScriptText() + "";
	} catch (err) {
		return "";
	}
}
function getCapID() {
	var capID1 = expression.getValue("$$capID1$$").value;
	var capID2 = expression.getValue("$$capID2$$").value;
	var capID3 = expression.getValue("$$capID3$$").value;
	return aa.cap.getCapID(capID1, capID2, capID3).getOutput();
}

var businessLicenseNumber = expression.getValue("ASI::PIC REMOVAL REQUEST::Business License Number");
var businessName = expression.getValue("ASI::PIC REMOVAL REQUEST::Business Name");
var form = expression.getValue("ASI::FORM");

var parentCapId = getParentByCapId(getCapID());

//load ASI table
var asitArray = loadASITable_("PIC HISTORY PHARMACIST", parentCapId);
if (asitArray) {
	var name = "";
	var found = false;
	for (i in asitArray) {
		var licNumber = asitArray[i]["License Number"].fieldValue;
		var endDate = asitArray[i]["End Date"].fieldValue;
		name = asitArray[i]["Name"].fieldValue;
		if (businessLicenseNumber.value + "" == licNumber + "" && (endDate == null || endDate == "")) {
			found = true;
			break;
		}
	}
	if (found == true) {
		businessName.value = name;
    businessName.readOnly = true
		businessLicenseNumber.message = "";
		expression.setReturn(businessName);
		expression.setReturn(businessLicenseNumber);
	} else {
		businessName.value = "";
    businessName.readOnly = true
		form.message = "You must enter valid license number.";
		businessLicenseNumber.message = "You must enter valid license number.";
		form.blockSubmit = true;
		expression.setReturn(form);
		expression.setReturn(businessLicenseNumber);
		expression.setReturn(businessName);
	}
}


function loadASITable_(tname, parentCapId) {

	//
	// Returns a single ASI Table array of arrays
	// Optional parameter, cap ID to load from
	//

	var itemCap = parentCapId;

	var gm = aa.appSpecificTableScript.getAppSpecificTableGroupModel(itemCap).getOutput();
	var ta = gm.getTablesArray()
	var tai = ta.iterator();

	while (tai.hasNext()) {
		var tsm = tai.next();
		var tn = tsm.getTableName();

		if (!tn.equals(tname))
			continue;

		if (tsm.rowIndex.isEmpty()) {
			//logDebug("Couldn't load ASI Table " + tname + " it is empty");
			return false;
		}

		var tempObject = new Array();
		var tempArray = new Array();

		var tsmfldi = tsm.getTableField().iterator();
		var tsmcoli = tsm.getColumns().iterator();
		var readOnlyi = tsm.getAppSpecificTableModel().getReadonlyField().iterator(); // get Readonly filed
		var numrows = 1;

		while (tsmfldi.hasNext()) // cycle through fields
		{
			if (!tsmcoli.hasNext()) // cycle through columns
			{
				var tsmcoli = tsm.getColumns().iterator();
				tempArray.push(tempObject); // end of record
				var tempObject = new Array(); // clear the temp obj
				numrows++;
			}
			var tcol = tsmcoli.next();
			var tval = tsmfldi.next();
			var readOnly = 'N';
			if (readOnlyi.hasNext()) {
				readOnly = readOnlyi.next();
			}
			var fieldInfo = new asiTableValObj(tcol.getColumnName(), tval, readOnly);
			tempObject[tcol.getColumnName()] = fieldInfo;

		}
		tempArray.push(tempObject); // end of record
	}
	return tempArray;
}
