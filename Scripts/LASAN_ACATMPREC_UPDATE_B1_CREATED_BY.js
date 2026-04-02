//LASAN_ACATMPREC_UPDATE_B1_CREATED_BY
// Update for ACA record when its created initially by Script as a temp record using aa.cap.createSimplePartialRecord
	// When submitted run this script to populate the B1_CREATED_BY = REC_FUL_NAM
	// This aides in other Accela features
	var agency = aa.getServiceProviderCode()
	var initialContext = aa.proxyInvoker.newInstance("javax.naming.InitialContext", null).getOutput();
	var ds = initialContext.lookup("java:/AA");
	var conn = ds.getConnection();
	var updateString = "UPDATE B1PERMIT SET B1_CREATED_BY = REC_FUL_NAM WHERE SERV_PROV_CODE = ? AND B1_PER_ID1 = ? AND B1_PER_ID2 = ? AND B1_PER_ID3 = ?";
	var sStmt = conn.prepareStatement(updateString);
	sStmt.setString(1, agency);
	sStmt.setString(2, capId.getID1());
	sStmt.setString(3, capId.getID2());
	sStmt.setString(4, capId.getID3());
	var rSet = sStmt.execute();
	sStmt.close();
	conn.close();