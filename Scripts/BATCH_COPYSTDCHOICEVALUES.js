/*------------------------------------------------------------------------------------------------------/
 Title : batch_copyStdChoiceValues
 Purpose : copy value and value descriptions from one standard choice to another.
 Author: Lynda Wacht             
 Functional Area : Standard Choice
 Description : copy value and value descriptions from one standard choice to another.
 Reviewed By: 
 Script Type : (EMSE, EB, Pageflow, Batch): Batch
 General Purpose/Client Specific : General
 Client developed for : 
 Parameters:
         logEmailAddress: Text: email address for log output
         emailLog: Y/N: whether or not to email the log                  
         sysFromEmail: Text: from email address for log output
         origStdCh: Text: name of std choice to copy from 
         NewStandardChoice: Text: name of std choice to copy to--Note this must exist
         CopyDescription : Y/N: Whether or not to copy value descriptions
 /------------------------------------------------------------------------------------------------------*/
 /*------------------------------------------------------------------------------------------------------/
 |
 | START: USER CONFIGURABLE PARAMETERS
 |
 /------------------------------------------------------------------------------------------------------*/
 var emailText = "";
 var debugText = "";
 var showDebug = true;   
 var showMessage = false;
 var message = "";
 //var maxSeconds = 4.5 * 60;
 var maxSeconds = 2 * 60;
 var br = "<br>";


 /*------------------------------------------------------------------------------------------------------/
 |
 | END: USER CONFIGURABLE PARAMETERS
 |
 /------------------------------------------------------------------------------------------------------*/
 sysDate = aa.date.getCurrentDate();
 batchJobResult = aa.batchJob.getJobID()
 batchJobName = "" + aa.env.getValue("BatchJobName");
 wfObjArray = null;
 var SCRIPT_VERSION = 3.0;

 eval(getMasterScriptText("INCLUDES_ACCELA_FUNCTIONS"));
 eval(getScriptText("INCLUDES_BATCH"));
 eval(getMasterScriptText("INCLUDES_CUSTOM"));

 override = "function logDebug(dstr){ if(showDebug) { aa.print(dstr); emailText+= dstr + \"<br>\"; } }";
 eval(override);

 function getScriptText(vScriptName){
         vScriptName = vScriptName.toUpperCase();
         var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
         var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(),vScriptName,"ADMIN");
         return emseScript.getScriptText() + "";
 }

 function getMasterScriptText(vScriptName) {
     vScriptName = vScriptName.toUpperCase();
     var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
     var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
     return emseScript.getScriptText() + "";
 }

 showDebug = true;
 batchJobID = 0;
 if (batchJobResult.getSuccess())
   {
   batchJobID = batchJobResult.getOutput();
   aa.print("Batch Job " + batchJobName + " Job ID is " + batchJobID);
   }
 else
   aa.print("Batch job ID not found " + batchJobResult.getErrorMessage());

 /*----------------------------------------------------------------------------------------------------/
 |
 | Start: BATCH PARAMETERS
 |
 /------------------------------------------------------------------------------------------------------*/
 /* test parameters
 aa.env.setValue("logEmailAddress", "lwacht@accela.com");
 aa.env.setValue("emailLog", "Y");
 aa.env.setValue("sysFromEmail", "donotreply@clarkconv.gov");
 aa.env.setValue("OriginalStandardChoice", "BATCH_EXP_BD_COMM_APPROVED_PLAN");
 aa.env.setValue("NewStandardChoice", "BATCH_EXP_BD_RES_PERMIT");
 aa.env.setValue("CopyDescription", "Y");
   */

 var logEmailAddress = getParam("logEmailAddress");                      // email to send report
 var emailLog = getParam("emailLog");                    
 var sysFromEmail = getParam("sysFromEmail");
 var origStdCh = getParam("OriginalStandardChoice");
 var newStdCh = getParam("NewStandardChoice");
 var copyDescrip = getParam("CopyDescription");

 /*----------------------------------------------------------------------------------------------------/
 |
 | End: BATCH PARAMETERS
 |
 /------------------------------------------------------------------------------------------------------*/
 var startDate = new Date();
 var startJSDate = new Date();
 startJSDate.setHours(0,0,0,0);
 var timeExpired = false;
 var useAppSpecificGroupName = false;


 var startTime = startDate.getTime();                    // Start timer
 var currentUserID = "ADMIN";
 var systemUserObj = aa.person.getUser("ADMIN").getOutput();


 /*------------------------------------------------------------------------------------------------------/
 | <===========Main=Loop================>
 |
 /-----------------------------------------------------------------------------------------------------*/

 aa.print("Start of Job");
 sysDate = aa.date.getCurrentDate();
 emailText += "Email log to:                        " + logEmailAddress + br;
 emailText += "Copy From std choice:      " + origStdCh + br;
 emailText += "Copy To std choice:           " + newStdCh + br;
 emailText += "Copy description:               " + copyDescrip + br;

 mainProcess();

 aa.print("End of Job: Elapsed Time : " + elapsed() + " Seconds");

 if (logEmailAddress.length && emailLog=="Y"){
         aa.print(emailText);
         aa.sendMail(sysFromEmail, logEmailAddress, "", batchJobName + " Results", emailText);
 }

 if (showDebug) {
         aa.eventLog.createEventLog("DEBUG", "Batch Process", batchJobName, aa.date.getCurrentDate(), aa.date.getCurrentDate(),"", emailText ,batchJobID);
 }

         //aa.print(emailText);
 /*------------------------------------------------------------------------------------------------------/
 | <===========END=Main=Loop================>
 /-----------------------------------------------------------------------------------------------------*/

 function mainProcess() {
 try{
         var bizDomScriptResultOrig= aa.bizDomain.getBizDomain(origStdCh);
         if (bizDomScriptResultOrig.getSuccess()) {
                 bizDomScriptArray = bizDomScriptResultOrig.getOutput().toArray();
                 for (var i in bizDomScriptArray) {
                         // this list is sorted the same as the UI, no reason to re-sort
                         var stdValue = bizDomScriptArray[i].getBizdomainValue();
                         var stdAct = bizDomScriptArray[i].getAuditStatus();
                         if(copyDescrip=="Y") {
                                 var stdDesc = bizDomScriptArray[i].getDescription();
                         }else{
                                 var stdDesc = "";
                         }       
                         var bizDomScriptResult = aa.bizDomain.getBizDomainByValue(newStdCh, stdValue);
                         if (bizDomScriptResult.getSuccess()) {
                                 logDebug("Standard Choices Item " + newStdCh + " and Value " + stdValue + " already exist.  " + newStdCh +"   is not added or updated.");
                                 emailText += "Standard Choices Item " + newStdCh + " and Value " + stdValue + " already exist.  " + newStdCh + "  is not added or updated." + br;
                         }else{
                                 //Proceed to add
                                 if (newStdCh != null && newStdCh.length && stdValue != null && stdValue.length && stdDesc != null ) {
                                         var bizDomScriptResult = aa.bizDomain.createBizDomain(newStdCh, stdValue, stdAct, stdDesc)
                                                 if (bizDomScriptResult.getSuccess()){
                                                         //check if new Std Choice actually created
                                                         logDebug("Successfully created Std Choice(" + newStdCh + "," + stdValue + ") = " + stdDesc);
                                                         emailText += "Successfully created Std Choice(" + newStdCh + "," + stdValue + ") = " + stdDesc + br;
                                                 }else{
                                                         logDebug("**ERROR creating Std Choice " + bizDomScriptResult.getErrorMessage());
                                                         emailText +="**ERROR creating Std Choice " + bizDomScriptResult.getErrorMessage() + br;
                                                 }
                                 } else
                                         logDebug("Could not create std choice, one or more null values");
                         }
                 }
         }

 }catch (err) {
         logDebug("A JavaScript Error occurred: batch_copyStdChoiceValues: " + err.message);
         logDebug(err.stack)
 }};

 /*------------------------------------------------------------------------------------------------------/
 | <===========Internal Functions and Classes (Used by this script)
 /------------------------------------------------------------------------------------------------------*/
