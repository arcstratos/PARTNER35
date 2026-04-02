/**
 * Pre, Post, Custom Scripts
 * Story Number: NA
 *  
 * Version 1 Date: July 20, 2019
 *
 * Updated March 9, 2021 by Accela - jaquino@accela.com
 *
 */
/**
 *@namespace Accela
 *@description This is used for pre, post and custom scripts used by the standard JSON scripts.
 *
 */
 
 var thisScript = "POST_LICENSE_RENEWAL"

try {
	function logDebugLocal(str) {
	logDebug("--" + thisScript + ": " + str)
	
}
logDebugLocal("Begin POSTSCRIPT")
//eval(getScriptText("INCLUDES_RECORD",null, false))


//Update 03.09.2021 by Jeremy Aquino
//Set the renewal status as "Complete" on the parent license record

try {
	//1. Get parent license CAPID
	var parentLicenseCAPID = parentCapId;
	logDebug("parent capid :" + parentLicenseCAPID);

	if (parentLicenseCAPID != null)
	{
			//2. Get projectScriptModel of renewal CAP.	
			    var result = aa.cap.getProjectByMasterID(parentLicenseCAPID, "Renewal", "Incomplete");
                //logDebug("result of getProjectByChildCapID : " + result.getOutput);
                if(result.getSuccess())
                {
                    projectScriptModels = result.getOutput();
                    if (projectScriptModels == null || projectScriptModels.length == 0)
                    {
                        logDebug("ERROR: Failed to get renewal CAP by parent CAPID(" + parentCapid + ") for review");
                    }
                    renewalCapProject = projectScriptModels[0];
                    //logDebug("renewalCapProject: " + renewalCapProject);
                }  
                else 
                {
                  logDebug("ERROR: Failed to get renewal CAP by parent CAP(" + parentCapid + ") for review: " + result.getErrorMessage());
                }

			if (renewalCapProject != null)
			{
				//3. Set parent license to "Active"
				if (activeLicense(parentLicenseCAPID))
				{
					//4. Set renewal CAP status to "Complete"
					renewalCapProject.setStatus("Complete");
					logDebug("SUCCESS: The parent license(" + parentLicenseCAPID + ") is activated.");
					aa.cap.updateProject(renewalCapProject);

					//5. move renew document to parent cap
					//aa.cap.transferRenewCapDocument(partialCapID, parentLicenseCAPID, false);
					//logDebug("Transfer document for renew cap. Source Cap: " + partialCapID + ", target Cap: " + parentLicenseCAPID);
					
					//6. Send approved license email to public user
					//aa.expiration.sendApprovedNoticEmailToCitizenUser(parentLicenseCAPID);
					//logDebug("send approved license email to citizen user.");
				}
			}
            else
            {
                logDebug("renewalCapProject is null");
            }
            
		
	
    }
} catch(err) {
	logDebug("Javascript error attempting to set the renewal status as Complete on the parent license record: " + err);
}


function editRegistationExp(itemCap, expDate) {
                             b1ExpResult = aa.expiration.getLicensesByCapID(itemCap);
                             if (b1ExpResult.getSuccess()) 
                             {
                                           b1Exp = b1ExpResult.getOutput();
                                           b1ExpInfo = b1Exp.getB1Expiration();
                                           if(b1ExpInfo)
                                           {
                                                          b1ExpInfo.setExpStatus("Active");
                                                          b1ExpInfo.setExpDate(expDate);
                                                          aa.expiration.editB1Expiration(b1ExpInfo);
														  editAppSpecific("Next Notification Date",dateAdd(expDate,-60),itemCap);
														  editAppSpecific("Next Notification","60 Day Notice",itemCap);
                                           }
                                           else{ logDebug("**WARNING: Edit expiration date failed..."); }
                                           
                             }else
                             {
                               logDebug("**WARNING: Cat't get expiration info of cap:" + itemCap);
                               return false;
                             }
              }

// get partial cap id
function getPartialCapID(capid)
{
	if (capid == null || aa.util.instanceOfString(capid))
	{
		return null;
	}
	//1. Get original partial CAPID  from related CAP table.
	var result = aa.cap.getProjectByChildCapID(capid, "EST", null);
	if(result.getSuccess())
	{
		projectScriptModels = result.getOutput();
		if (projectScriptModels == null || projectScriptModels.length == 0)
		{
			aa.print("ERROR: Failed to get partial CAP with CAPID(" + capid + ")");
			return null;
		}
		//2. Get original partial CAP ID from project Model
		projectScriptModel = projectScriptModels[0];
		return projectScriptModel.getProjectID();
	}  
	else 
	{
		aa.print("ERROR: Failed to get partial CAP by child CAP(" + capid + "): " + result.getErrorMessage());
		return null;
	}
}
// ---------------------------------------------------------------------------------------------------

function getRenewalCapByParentCapIDForReview(parentCapid)
{
	/*if (parentCapid == null || aa.util.instanceOfString(parentCapid))
	{
		return null;
	}
    */
	//1. Get parent license for review
    logDebug("getRenewalCapByParentCapIDForReview start");
	var result = aa.cap.getProjectByMasterID(parentCapid, "Renewal", "Incomplete");
    logDebug("result of getProjectByChildCapID : " + result.getOutput);
    if(result.getSuccess())
	{
		projectScriptModels = result.getOutput();
		if (projectScriptModels == null || projectScriptModels.length == 0)
		{
			logDebug("ERROR: Failed to get renewal CAP by parent CAPID(" + parentCapid + ") for review");
			return null;
		}
		//2. return parent CAPID.
		projectScriptModel = projectScriptModels[0];
		return projectScriptModel;
	}  
    else 
    {
      logDebug("ERROR: Failed to get renewal CAP by parent CAP(" + parentCapid + ") for review: " + result.getErrorMessage());
      return null;
    }
}

function isWorkflowApproveForReview(capID, wfTask, stepNum, processID, taskStatus)
{
	if (capID == null || aa.util.instanceOfString(capID) 
		|| stepNum == null || processID == null 
		|| wfTask == null || taskStatus == null)
	{
		return false;
	}
	if (wfTask.length()  == 0)
	{
		return false;
	}
	//1. Get workflow task item
	var result = aa.workflow.getTask(capID, stepNum, processID);
    if(result.getSuccess())
	{
		taskItemScriptModel = result.getOutput();
		if (taskItemScriptModel == null)
		{
			aa.print("ERROR: Failed to get workflow task with CAPID(" + capID + ") for review");
			return false;
		}
		//2. Check to see if the agency user approve renewal application .
		if (taskItemScriptModel.getTaskDescription().equals(wfTask)
			&& "Renewal Status".equals(wfTask)
			&& "Approved".equals(taskStatus))
		{
			return true;
		}	
		else
		{
			aa.print("Issuing license (" + wfTask +") don't have been approved");
		}
	}  
    else 
    {
      aa.print("ERROR: Failed to get workflow task(" + capID + ") for review: " + result.getErrorMessage());
    }
	return false;
}

function getParentCapIDForReview(capid)
{
	/*
    if (capid == null || aa.util.instanceOfString(capid))
	{
		return null;
	}*/
	//1. Get parent license for review
	var result = aa.cap.getProjectByChildCapID(capid, "Renewal", "Incomplete");
    logDebug("result of getProjectByChildCapID : " + result.getOutput);
    if(result.getSuccess())
	{
		projectScriptModels = result.getOutput();
		if (projectScriptModels == null || projectScriptModels.length == 0)
		{
			logDebug("ERROR: Failed to get parent CAP with CAPID(" + capid + ") for review");
			return null;
		}
		//2. return parent CAPID.
		projectScriptModel = projectScriptModels[0];
		return projectScriptModel.getProjectID();
	}  
    else 
    {
      aa.logDebug("ERROR: Failed to get parent CAP by child CAP(" + capid + ") for review: " + result.getErrorMessage());
      return null;
    }
}

function isReadyRenew(capid)
{
	if (capid == null || aa.util.instanceOfString(capid))
	{
		return false;
	}
	var result = aa.expiration.isExpiredLicenses(capid);
    if(result.getSuccess())
	{
		return true;
	}  
    else 
    {
      aa.print("ERROR: Failed to get expiration with CAP(" + capid + "): " + result.getErrorMessage());
    }
	return false;
}