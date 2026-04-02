//@ts-check
/**
 * CRM to Core SR integration scripts, executed when a new SR is created via construct.
 * 
 * @namespace WTUA:ServiceRequest/CRM/CRM/NA
 */

/**
 * 
 * 
 * @param {any} shadowIdObj 
 * @param {any} wfTaskId 
 * @param {any} wfStatusId 
 * @param {any} wfCommentText 
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 * @returns {object} core record created from process or empty if failure.
 */
function processShadowRecord(shadowIdObj, wfTaskId, wfStatusId, wfCommentText) {
    var functionTitle = "processShadowRecord: ";
    var newCoreCapId = new com.accela.aa.aamain.cap.CapIDModel();

    // get JSON Config for CRM to Core Integration Rules
    eval(getScriptText("CONF_CRM_INTEGRATION_RULES", null, false));
    if (typeof rules == 'undefined') {
        logDebug(functionTitle + "Unable to retrieve rules from CONF_CRM_INTEGRATION_RULES script.");
        return newCoreCapId;
    } else {
        logDebug(functionTitle + "Configuration CONF_CRM_INTEGRATION_RULES processed.");
    }

    try {
        // automation on Workflow Work Order / Work Order
        if (wfTaskId == "Investigation" && wfStatusId == "Work Order") {
            newCoreCapId = autoCreateRecordFromCRM(shadowIdObj, rules);
            if (newCoreCapId) {
                logDebug(functionTitle + "New record id: " + newCoreCapId);
            } else {
                logDebug(functionTitle + "Function autoCreateRecordFromCRM(" + shadowIdObj + ")");
                logDebug(functionTitle + "didn't return a core CRM record ID. Exiting function.");
                return newCoreCapId;
            }
        } else {
            logDebug(functionTitle + "Wrong Workflow Task/Status to create core record.");
            logDebug(functionTitle + "(WFT: " + wfTaskId + "; WFS: " + wfStatusId + ")");
            //return;
        }

        // add comment to records related to CRM shadow record
        if (wfTaskId == "Investigation" && wfStatusId == "Comment") {
            var childRecs = getRelatedRecdsDown("ServiceRequest/*/*/*", shadowIdObj);
            if (childRecs == undefined || childRecs.length == 0) {
                logDebug(functionTitle + "No child records found for the shadow record " + shadowIdObj);
            }

            for (var c in childRecs) {
                var thisChildId = childRecs[c];
                createCapComment(wfCommentText, thisChildId);
                logDebug(functionTitle + "Successfully added comment to CRM Core Record " + thisChildId);
            }

        }
    } catch (err) {
        logDebug(functionTitle + "Error executing script. Error: " + err);
    }
    return newCoreCapId;
}

/**
 * 
 * 
 * @param {any} parentChildArr 
 * @param {any} rulesArr 
 * @param {any} originalCapID 
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 */
function propogateRule(parentChildArr, rulesArr, originalCapID) {
    var functTitle = "propogateRule(): ";
    logDebug(functTitle + "...");

    logDebug(functTitle + "parentChildArr = " + parentChildArr.toString());
    if (parentChildArr && rulesArr && originalCapID && parentChildArr.length > 0) {
        for (var x in parentChildArr) {
            var y = parentChildArr[x];
            callBackToCRM(y);
            //logDebug("propogateRule(): parentChildArr[" + x + "] = " + parentChildArr[x]);
            var altId = y.getCustomID() + "";
            logDebug("propogateRule(): Alt Id = " + altId);
            // try {
            // var getCapResult = aa.cap.getCapID(altId);
            // } catch (err) {
            //     logDebug("propogateRule(): Error in API = " + err.Message);
            // }
            var c = getApplication(altId);
            if (c) {
                capId = c;

                var params = aa.util.newHashtable();
                addPropogationParams(params);

                for (var PropRule in rulesArr) {
                    var pr = rulesArr[PropRule];
                    if (pr.Task) {
                        if (pr.Activate_Task) {
                            activateTask(pr.Task);
                            logDebug("Task Activated: " + pr.Task);
                        }

                        if (pr.Assign_Task) {
                            assignTask(pr.Task, pr.Assign_Task);
                            logDebug("Task Assigned: Task: " + pr.Task + " User: " + pr.Assign_Task);
                        }

                        var comms = pr.Set_Comment_Static;
                        if (pr.Add_Standard_Comments) {
                            for (c in pr.Add_Standard_Comments) {
                                var add_StComment = pr.Add_Standard_Comments[c];
                                //get standard comment from group/type/commentid
                                var stdComment = getStandardComment(add_StComment.Type, add_StComment.Comment_ID, null);
                                if (stdComment != "") {
                                    if (comms != "") {
                                        comms += "<br />";
                                    }
                                    comms += stdComment;
                                }
                            }
                        }

                        comms = setParams(comms, params);

                        if (comms) {
                            if (comms != "") {
                                //editTaskComment(pr.Task, comms);
                                //logDebug("Comments Added To Workflow Task: " + pr.Task);
                                //logDebug("Comments Added: " + comms);
                                if (pr.Copy_To_Record_Comments) {
                                    createCapComment(comms, capId);
                                    logDebug("CapComment Created");
                                }
                            }
                        }

                        if (pr.Set_Status) {
                            if (pr.Disposition) {
                                switch (pr.Disposition.toString().toUpperCase()) {
                                    case "UPDATE":
                                        updateTask(pr.Task, pr.Set_Status, comms, "Updated via propogation rules");
                                        logDebug("Task Status Updated: " + pr.Task + "/" + pr.Set_Status + ": " + comms);
                                        break;
                                    case "CLOSE":
                                        closeTask(pr.Task, pr.Set_Status, comms, "Updated via propogation rules");
                                        logDebug("Task Closed: " + pr.Task + "/" + pr.Set_Status + ": " + comms);
                                        break;
                                    case "LOOP":
                                        loopTask(pr.Task, pr.Set_Status, comms, "Updated via propogation rules");
                                        logDebug("Loop Task: " + pr.Task + "/" + pr.Set_Status + ": " + comms);
                                        break;
                                    case "BRANCH":
                                        branchTask(pr.Task, pr.Set_Status, comms, "Updated via propogation rules");
                                        logDebug("Branching Task: " + pr.Task + "/" + pr.Set_Status + ": " + comms);
                                        break;
                                }
                            }
                        }
                    }

                    if (pr.Send_Notifications) {
                        propogationNotification(pr.Send_Notifications, capId, params);
                    }

                    if (pr.Fire_WTUA_Event) {
                        runWTUAForWFTaskWFStatus(pr.Task, pr.WF_Process, pr.Set_Status, capId, wfComment);
                    }
                }
            }
        }
        capId = originalCapID;
    }
    capId = originalCapID;
}

/**
 * 
 * 
 * @param capIdObj {object}
 * @param wfTask {string}
 * @param wfStatus {string}  
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 */
function process_WF_JSON_Rules(capIdObj, wfTask, wfStatus) {
    //get the app type array from the passed in cap object
    var functTitle = "process_WF_JSON_Rules(): ";
    var capObj = aa.cap.getCap(capIdObj).getOutput();
    var appTypeArray = capObj.capType.toString().split("/");
    var rules = getScriptText("CONF_" + appTypeArray[0].toUpperCase() + "_WORKFLOW_RULES");
    rules = JSON.parse(rules);

    logDebug(functTitle + "MODULE: " + appTypeArray[0].toUpperCase());
    logDebug(functTitle + "INPUT: wfTask: " + wfTask);
    logDebug(functTitle + "INPUT: wfStatus: " + wfStatus);
    logDebug(functTitle + "INPUT: record: " + capIdObj.customID);

    //check to see if there are rules set for this group. If not, exit
    if (rules === undefined) {
        logDebug(functTitle + "*** There are no rules defined for this module. ***");
        return;
    }

    try {
        if (rules) {
            if (typeof (appTypeArray) == "object") {
                logDebug(functTitle + "Processing rules for */*/*/*");
                process_WF_JSON_Rules_Real(rules, "*/*/*/*", wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/*/*/*");
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/*/*/*", wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/" + appTypeArray[1] + "/*/*");
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/" + appTypeArray[1] + "/*/*", wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/*");
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/*", wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/*/" + appTypeArray[2] + "/*");
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/*/" + appTypeArray[2] + "/*", wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/*/" + appTypeArray[2] + "/" + appTypeArray[3]);
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/*/" + appTypeArray[2] + "/" + appTypeArray[3], wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/*/*/" + appTypeArray[3]);
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/*/*/" + appTypeArray[3], wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/" + appTypeArray[1] + "/*/" + appTypeArray[3]);
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/" + appTypeArray[1] + "/*/" + appTypeArray[3], wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");

                logDebug(functTitle + "Processing rules for " + appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/" + appTypeArray[3]);
                process_WF_JSON_Rules_Real(rules, appTypeArray[0] + "/" + appTypeArray[1] + "/" + appTypeArray[2] + "/" + appTypeArray[3], wfTask, wfStatus);
                logDebug(functTitle + "Processing finished");
            }
        }
    } catch (err) {
        logDebug(functTitle + "Error in process_WF_JSON_Rules(): " + err.message);
    }
}

/**
 * processes the propagation rules for the passed in record, task, and status.
 * 
 * @param {object} rules 
 * @param {string} RecordTypeAlias 
 * @param {string} task
 * @param {string} status
 * 
 * @returns void
 * 
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 */
function process_WF_JSON_Rules_Real(rules, RecordTypeAlias, task, status) {
    var functTitle = "process_WF_JSON_Rules_Real(): ";
    // logDebug(functTitle + "INPUT:RecordTypeAlias: " + RecordTypeAlias);
    // logDebug(functTitle + "INPUT:Task: " + task);
    // logDebug(functTitle + "INPUT:Status: " + status);

    var taskMatch = false;
    var statusMatch = false;
    var originalCapID = capId;

    if (typeof task == "undefined") {
        task = null;
        logDebug(functTitle + "WARNING: input task is undefined.");
    }

    if (typeof status == "undefined") {
        status = null;
        logDebug(functTitle + "WARNING: input status is undefined.");
    }

    if (typeof rules == "undefined") {
        logDebug(functTitle + "ERROR: input rules is undefined. Unable to continue processing. Exiting.");
        return;
    }

    var rule = rules[RecordTypeAlias];
    if (rule) {
        logDebug(functTitle + "We Have Rules For This Record Type: " + RecordTypeAlias);

        for (var i in rule) {
            var r = rule[i];

            if (!r.Task) {
                r.Task = task;
            }
            if (!r.Status) {
                r.Status = status;
            }
            for (var j = 0; j < r.Task.length; j++) {
                if (task == r.Task[j]) {
                    logDebug(functTitle + "Task matches rule task! ");
                    taskMatch = true;
                    break;
                }
            }

            for (var k = 0; k < r.Status.length; k++) {
                if (status == r.Status[k]) {
                    logDebug(functTitle + "Status matches rule status! ");
                    statusMatch = true;
                    break;
                }
            }

            // if (r.Task.indexOf(task) > -1) {
            //     taskMatch = true;
            //     logDebug("Task matches rule task! ");
            // }

            // if (r.Status.indexOf(status) > -1) {
            //     statusMatch = true;
            //     logDebug("Status matches rule status! ");
            // }

            if (taskMatch && statusMatch) {
                logDebug(functTitle + "We Have Rules For This Task & Status : Task = " + task + " Status = " + status);
                if (r.Propogation_Rules_Current_Record) {
                    logDebug(functTitle + "We Have Propogation Rules For The Current Record");
                    var singleArrayOfCap = [originalCapID];
                    propogateRule(singleArrayOfCap, r.Propogation_Rules_Current_Record, originalCapID);
                }

                //logDebug("Other Record Type: " + r.Propogation_Rules_Other_Records);

                if (r.Propogation_Rules_Other_Records) {
                    for (var pr in r.Propogation_Rules_Other_Records) {
                        var z = r.Propogation_Rules_Other_Records[pr];

                        if (z.Record_Type && z.Propogation_Rules) {
                            logDebug(functTitle + "We Have A Record Type & Propogation Rules");
                            var parents = getParentsWithExclusions(z.Record_Type, z.Record_Types_Excluded);
                            if (parents && parents.length > 0) {
                                propogateRule(parents, z.Propogation_Rules, originalCapID);
                            }

                            var children = getChildrenWithExclusions(z.Record_Type, capId, z.Record_Types_Excluded);
                            if (children && children.length > 0) {
                                propogateRule(children, z.Propogation_Rules, originalCapID);
                            }
                        }
                    }
                }

                var params = aa.util.newHashtable();
                addPropogationParams(params);

                //Add Record Comments
                if (r.Add_Record_Comments) {
                    logDebug(functTitle + "Record Comments");
                    for (var c in r.Add_Record_Comments) {
                        var co = r.Add_Record_Comments[c];
                        if (co.Record_Types) {
                            var comm = getStandardComment(co.Type, co.Comment_ID, params);
                            if (comm != "") {
                                logDebug(functTitle + "We have Comments to Add to Record");
                                for (var rt in co.Record_Types) {
                                    var RecType = co.Record_Types[rt];
                                    var coParents = getParents(RecType);
                                    var coChildren = getChildren(RecType);

                                    if (coParents) {
                                        addRecordComments(coParents, comm, null);
                                        logDebug(functTitle + "Record Comment Added To Parents");
                                    }
                                    if (coChildren) {
                                        addRecordComments(coChildren, comm, null);
                                        logDebug(functTitle + "Record Comment Added To Children");
                                    }
                                }
                            }
                        }
                    }
                }

                //Send Notifications
                if (r.Send_Notifications) {
                    propogationNotification(r.Send_Notifications, capId, params);
                }

                //Update ASI Mapping
                if (r.Update_ASI) {
                    logDebug(functTitle + "Update ASI");
                    for (var v in r.Update_ASI) {
                        var zz = r.Update_ASI[v];

                        if (zz) {
                            var rType = zz.Source_Record_Type;
                            if (rType) {
                                if (zz.Push_All_ASI_To_Record_Types) {
                                    for (var m in zz.Push_All_ASI_To_Record_Types) {
                                        var n = zz.Push_All_ASI_To_Record_Types[m];

                                        //Check Match On Parents
                                        var p = getParents(n);
                                        for (var l in p) {
                                            var b = p[l];
                                            copyASIFields(capId, getApplication(b.getCustomID()));
                                            logDebug(functTitle + "Pushed All ASI To Parent");
                                        }

                                        //Check Match On Children
                                        var cc = getChildren(n);
                                        for (var f in cc) {
                                            var d = cc[f];
                                            copyASIFields(capId, getApplication(d.getCustomID()));
                                            logDebug(functTitle + "Pushed All ASI To Children");
                                        }
                                    }
                                }

                                if (zz.Updates) {
                                    for (var o in zz.Updates) {
                                        var source = zz.Updates[o];

                                        var s_ASI_Value = source.Static_Value;
                                        if (!s_ASI_Value) {
                                            s_ASI_Value = getAppSpecific(source.ASI_Group + ":" + source.ASI_Field);
                                        }

                                        if (s_ASI_Value) {
                                            if (source.Update_To) {
                                                for (var t in source.Update_To) {
                                                    var u = source.Update_To[t];

                                                    //Check Match On Parents
                                                    var pp = getParents(rType);
                                                    editASI(pp, u.ASI_Group, u.ASI_Field, s_ASI_Value);
                                                    logDebug(functTitle + "Parent ASI Updated");

                                                    //Check Match On Children
                                                    var ccc = getChildren(rType);
                                                    editASI(ccc, u.ASI_Group, u.ASI_Field, s_ASI_Value);
                                                    logDebug(functTitle + "Child ASI Updated");
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                break;
            }
        }
    }

}

/**
 * Checks to see if the passed in string is empty or not.
 * 
 * @param {any} str 
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 * @returns {boolean} true or false if the string is empty or not.
 */
function isEmpty(str) {
    return (!str || 0 === str.length);
}

/**
 * Takes as parameters two JSON objects defining the rule sets and merges
 * the two and returns the merged rule set. childRules values take 
 * precedence over global rules.
 *
 * @param {object} rules - JSON object containing the full rules set
 * @param {string} recordType - record type string
 * @returns {object}
 */
function MergeRules(rules, recordType) {
    var functTitle = "MergeRules(): ";
    var newRules = {
        "Propogation_Rules": {},
        "Address_Parsing": {},
        "Custom_Field_Map": {}
    };

    var recordTypeArray = recordType.split("/");

    logDebug(functTitle + "Merging default rules with rules for record type " + recordType.toString());
    var global = rules.GlobalRules;
    var childRules = findRecordTypeRule(rules, recordTypeArray);

    if ("" + global != "undefined") {
        newRules = global;
    }

    if (typeof childRules != "undefined") {
        if (childRules != null &&
            childRules != "") {
            // merge propagation rules
            if (childRules.Propogation_Rules) {
                Object.keys(childRules.Propogation_Rules).forEach(function (key) {
                    newRules.Propogation_Rules[key] = childRules.Propogation_Rules[key];
                });
            }

            // merge address parsing rules
            if (childRules.Address_Parsing) {
                Object.keys(childRules.Address_Parsing).forEach(function (key) {
                    newRules.Address_Parsing[key] = childRules.Address_Parsing[key];
                });
            }

            // merge custom field map rules
            if (childRules.Custom_Field_Map) {
                Object.keys(childRules.Custom_Field_Map).forEach(function (key) {
                    newRules.Custom_Field_Map[key] = childRules.Custom_Field_Map[key];
                });
            }
        }
    } else {
        logDebug(functTitle + "No rules exist for this record type, " + recordType);
        return;
    }

    logDebug(functTitle + "Successfully merged rule sets.");
    //return merged rule set
    return newRules;
}

/**
 * Auto create service request, work order or enforcement record from new CRM shadow record
 * @example The "Foreign Association" record type mapping must be configured on the CRM Request Type. 
 * The integration saves the foreign association record type on the CRM shadow record custom field: Workorder Record Type
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 * 
 * @param {any} crmRecordObj Shadow record Object 
 * @param {any} rules 
 * @returns {string} Core Record Id
 */
function autoCreateRecordFromCRM(crmRecordObj, rules) {
    var functTitle = "autoCreateRecordFromCRM: ";
    var validateAddress = false;
    logDebug(functTitle + "Shadow Record ID: " + crmRecordObj);
    try {
        // Get target core record type from shadow record CustomField.Workorder Record Type
        var crmReqType = getAppSpecific("Request Type");
        var coreRecType = getAppSpecific("Workorder Record Type");
        logDebug(functTitle + "Shadow Record Workorder Record Type: " + coreRecType);

        if (isEmpty(coreRecType)) {
            logDebug(functTitle + "The Core Record Type could not be created.");
            logDebug(functTitle + "No record type has been mapped.");
            logDebug(functTitle + "Check Request Type Foreign Association config in CRM: " + crmReqType);
            logDebug(functTitle + "Exiting.");
            return "";
        } else {
            logDebug(functTitle + "Begin");
            //check if the shadow record has already created a core SR record (otherwise it will create dups)
            var coreRecordID = getAppSpecific("Core Request ID");
            if (!isEmpty(coreRecordID)) {
                logDebug(functTitle + "Core record already exists: " + coreRecordID);
                logDebug(functTitle + "Exiting.");
                return "";
            }


            //update contact types from individual to "Complainant"
            editContactType("individual", "Complainant");

            //create the core record as a child of the CRM shadow record
            var coreReqTypeArr = coreRecType.split("/");

            // get rules
            var crmChildTypeRules = MergeRules(rules, coreRecType);
            if (crmChildTypeRules == null) {
                logDebug(functTitle + "No rules exist in CONF_CRM_INTEGRATION_RULES for this record type. Exiting.");
                return;
            }
            //logDebug("crmChildTypeRules: " + JSON.stringify(crmChildTypeRules));

            // Verify attached reference address. Then look up the address if
            // the reference address wasn't attached, then attach parcels and 
            // related info, and then attach owners for the attached parcels.
            removeTransactionAddresses(crmRecordObj);
            if (!verifyReferenceAddress(crmRecordObj, crmChildTypeRules)) {
                validateAddress = attachReferenceAddress(crmRecordObj, crmChildTypeRules);
            } else {
                syncAddressDistrictsFromRef(crmRecordObj);
                validateAddress = true;
            }
            attachReferenceParcels(crmRecordObj, crmChildTypeRules);
            addParcelOwnersToRecord(crmRecordObj);

            var coreRecordObj = createChild(coreReqTypeArr[0], coreReqTypeArr[1], coreReqTypeArr[2], coreReqTypeArr[3], crmReqType);
            if (coreRecordObj) {
                //     //update the Core Request ID on the CRM shadow record custom fields
                coreRecordID = coreRecordObj.getCustomID();
                logDebug(functTitle + "Core Request ID: " + coreRecordID);
                editAppSpecific("Core Request ID", coreRecordID);

                //     //validate CRM address before creating child
                //     validateAddress = validateCRMAddress(crmRecordObj, coreRecordObj, crmChildTypeRules);

                //     logDebug(functTitle + "validateAddress: " + validateAddress);

                if (validateAddress) {

                    //copy the address from the shadow record to the core record
                    try {
                        copyAddresses(crmRecordObj, coreRecordObj);
                        syncAddressDistrictsFromRef(coreRecordObj);
                    } catch (err) {
                        logDebug(functTitle + '**ERROR: ' + err.message);
                    }

                    //get the parcel for the validated address
                    try {
                        copyParcels(crmRecordObj, coreRecordObj);
                        updateRefParcelToCap(coreRecordObj);
                    } catch (err) {
                        logDebug(functTitle + '**ERROR: ' + err.message);
                    }

                    //copy the owner from the SHADOW record to the CORE record.
                    try {
                        copyOwner(crmRecordObj, coreRecordObj);
                    } catch (err) {
                        logDebug(functTitle + '**ERROR: ' + err.message);
                    }

                    //loop through the attached parcels and copy the GIS objects to the record
                    try {
                        CopyParcelGISObjectsToRecord(coreRecordObj);
                    } catch (err) {
                        logDebug(functTitle + '**ERROR: ' + err.message);
                    }
                }

                // update location and request type on target core record
                var location = getAppSpecific("Location");
                logDebug(functTitle + "Shadow Record Custom Field - Location: " + location);
                createASIField(crmRecordObj, coreRecordObj, "Location", "CRM Location", location);
                //editAppSpecific("Location", location, coreRecordObj);
                logDebug(functTitle + "Shadow Record Custom Field - Request Type: " + crmReqType);
                createASIField(crmRecordObj, coreRecordObj, "Request Type", "CRM Request Type", crmReqType);
                //editAppSpecific("Request Type", crmReqType, coreRecordObj);

                //copy the CRM request description to the core record description

                var crmRequestDesc = "";
                try {
                    crmRequestDesc = workDescGet(crmRecordObj);
                } catch (err) {
                    logDebug(functTitle + "Error retrieving work description: " + err);
                }
                logDebug(functTitle + "Shadow Record Description: " + crmRequestDesc);
                editRecordDescription(crmRequestDesc, coreRecordObj);

                //update Core SR custom fields from CRM
                copyCustomFieldsFromCRM(crmRecordObj, coreRecordObj, rules);
                logDebug(functTitle + "Copied Custom Fields from Shadow Record to Core Record.");

                //copy any comments from CRM shadow record to the Core SR
                copyRecordComments(crmRecordObj, coreRecordObj);
                logDebug(functTitle + "Copied Comments from Shadow Record to Core Record.");

                //copy attachments from CRM shadow record
                copyDocuments(crmRecordObj, coreRecordObj);
                logDebug(functTitle + "Copied Documents from Shadow Record to Core Record.");

                //link contacts to ref
                try {
                    createRefContactsFromCapContactsAndLink(coreRecordObj, null, null, false, false, comparePeopleStandard);
                    logDebug(functTitle + "Linked Core Record Contacts to Reference Contacts.");
                } catch (err) {
                    logDebug(functTitle + "Unable to link contacts. Message = " + err.Message);
                }

                logDebug(functTitle + "CRM Address validated?: " + validateAddress);
                //if the address is not validated, update SR workflow = "Address Validation Required"
                if (!validateAddress) {
                    var crmAddress = getAppSpecific("Location", crmRecordObj);
                    //for backward compatibility
                    var initialWfTask = "Intake";
                    if (crmChildTypeRules) {
                        if (crmChildTypeRules.Propogation_Rules) {
                            if (crmChildTypeRules.Propogation_Rules.Initial_Task) {
                                initialWfTask = crmChildTypeRules.Propogation_Rules.Initial_Task;
                            }
                        }
                    }

                    logDebug(functTitle + "Initial Workflow Task: " + initialWfTask);
                    updateTask(initialWfTask, "Address Validation Required", "Address could not be validated: " + crmAddress, "Updated via script", "", coreRecordObj);
                    logDebug(functTitle + "Address Not Validated. WFT set to 'Address Validation Required'.");
                } else {
                    //propogate workflow based on JSON rules
                    //logDebug("RULES: " + JSON.stringify(rules));
                    //logDebug("CHILD RULES: " + JSON.stringify(crmChildTypeRules));
                    updateCoreSRWorkflow(crmRecordObj, coreRecordObj, rules);
                    logDebug(functTitle + "Workflow Propogation based on CONF_SR_WORKFLOW_RULES.");

                }

                //if configured, execute the ASA for the child record.
                if (crmChildTypeRules) {
                    if (crmChildTypeRules.Propogation_Rules) {
                        if (crmChildTypeRules.Propogation_Rules.Fire_ASA_Event) {
                            runASAForCapId(coreRecordObj);
                        }
                    }
                }
            }
            //logDebug("DEBUG: before callback function. crmRecordObj = " + crmRecordObj);
            callBackToCRM(crmRecordObj);
            //logDebug("DEBUG: after callback function. crmRecordObj = " + crmRecordObj);
            return coreRecordObj;
        }
    } catch (err) {
        logDebug(functTitle + "Error creating core SR type from CRM: " + err);
    }
}

function callBackToCRM(capIdObj) {
    var functTitle = "callBackToCRM(): ";

    if (!(capIdObj && capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logDebug(functTitle + "record object parameter (capIdObj) is the wrong object class. Exiting.");
        return false;
    }

    var resp, result;
    var capIdString = capIdObj.serviceProviderCode + "-" + capIdObj.ID1 + "-" + capIdObj.ID2 + "-" + capIdObj.ID3;

    var token = lookup("CRM_INTEGRATION", "AuthorizationToken");
    if (token == null || token == "") {
        logDebug(functTitle + "Token value from CRM_INTEGRATION standard choice is missing. Exiting");
        return false;
    }

    var baseURL = lookup("CRM_INTEGRATION", "BaseUrl");
    if (baseURL == null || baseURL == "") {
        logDebug(functTitle + "Base URL value from CRM_INTEGRATION standard choice is missing. Exiting");
        return false;
    }

    var integrationId = lookup("CRM_INTEGRATION", "IntegrationId");
    if (integrationId == null || integrationId == "") {
        logDebug(functTitle + "Integration Id value from CRM_INTEGRATION standard choice is missing. Exiting");
        return false;
    }

    var url = baseURL + "/app/notify/synch_request/" + integrationId + "/" + capIdString;

    // logOutput(functTitle, "Token=" + token, "INFO", true, capIdObj);
    // logOutput(functTitle, "URL=" + url, "INFO", true, capIdObj);

    try {
        var headers = {
            "Authorization": token
        };

        resp = httpClient(url, 'GET', headers, null, null, null);
    } catch (err) {
        return false;
    }

    if (resp.getSuccess()) {
        result = resp.getOutput();
        result = JSON.parse(result.result);
        if (result && result.success && result.success == true) {
            logOutput(functTitle, "Record successfully added to CRM sync queue", "INFO", true, capIdObj);
        } else if (result && result.success == false) {
            logOutput(functTitle, "Unable to add record to CRM sync queue. Message = " + result.message, "ERROR", true, capIdObj);
            return false;
        } else {
            logOutput(functTitle, "Unsuccessful transaction. Message = " + result);
        }
    } else {
        logDebug(functTitle + "Error calling httpClient function. Message = " + resp.getErrorMessage())
    }

    return true;
}

/**
 * httpClient builds an Apache commons 3.1 httpclient for
 * the specified method and submits the request. It then 
 * takes the response and formats it into an AA Script Result
 * and returns.
 * 
 * @param {any} url - The endpoint URL
 * @param {any} method - HTTP method (POST, GET, PUT)
 * @param {any} headers - Array of header key value pairs. Key is header name, value is header value
 * @param {any} content - Needed for POST and sometimes PUT. String content of package
 * @param {any} contentType - Optional. if content type is omitted, value is set to text/xml
 * @param {any} encoding - Optional. If encoding is omitted, value is set to utf-8
 * @returns AA Script Result Object
 */
function httpClient(url, method, headers, content, contentType, encoding) {
    //content type and encoding are optional; if not sent use default values
    contentType = (typeof contentType != 'undefined') ? contentType : 'text/xml';
    encoding = (typeof encoding != 'undefined') ? encoding : 'utf-8';

    //build the http client, request content, and post method from the apache classes
    //@ts-ignore
    var httpClientClass = org.apache.commons.httpclient;
    var httpClient = new httpClientClass.HttpClient();

    switch (method.toUpperCase()) {
        case "POST":
            method = new httpClientClass.methods.PostMethod(url);
            break;
        case "GET":
            method = new httpClientClass.methods.GetMethod(url);
            content = "";
            break;
        case "PUT":
            method = new httpClientClass.methods.PutMethod(url);
            break;
        default:
            method = '';
    }

    if (typeof headers != 'undefined') {
        for (var key in headers) {
            method.setRequestHeader(key, headers[key]);
        }
    }

    if (typeof content != 'undefined' && content != '') {
        var requestEntity = new httpClientClass.methods.StringRequestEntity(content, contentType, encoding);
        method.setRequestEntity(requestEntity);
    }

    //set variables to catch and logic on response success and error type. build a result object for the data returned
    var resp_success = true;
    var resp_errorType = null;

    var resultObj = {
        resultCode: 999,
        result: null
    };

    //execute the http client call in a try block and once complete, release the connection
    try {
        resultObj.resultCode = httpClient.executeMethod(method);
        resultObj.result = method.getResponseBodyAsString();

    } finally {
        method.releaseConnection();
    }

    //if any response other than transaction success, set success to false and catch the error type string
    if (resultObj.resultCode.toString().substr(0, 1) !== '2') {
        resp_success = false;
        resp_errorType = httpStatusCodeMessage(resultObj.resultCode);
    }

    //create script result object with status flag, error type, error message, and output and return
    //@ts-ignore
    var scriptResult = new com.accela.aa.emse.dom.ScriptResult(resp_success, resp_errorType, resultObj.result, resultObj);

    return scriptResult;
}

/**
 * Takes a status code and returns the standard HTTP status code string
 *
 * @param {any} statusCode - Integer of the status code returned from an HTTP request.
 * @returns string description of HTTP status code
 */
function httpStatusCodeMessage(statusCode) {
    switch (statusCode) {
        case 100:
            return "100 - Continue";
        case 101:
            return "101 - Switching Protocols";
        case 200:
            return "200 - OK";
        case 201:
            return "201 - Created";
        case 202:
            return "202 - Accepted";
        case 203:
            return "203 - Non-Authoritative Information";
        case 204:
            return "204 - No Content";
        case 205:
            return "205 - Reset Content";
        case 206:
            return "206 - Partial Content";
        case 300:
            return "300 - Multiple Choices";
        case 301:
            return "301 - Moved Permanently";
        case 302:
            return "302 - Found";
        case 303:
            return "303 - See Other";
        case 304:
            return "304 - Not Modified";
        case 305:
            return "305 - Use Proxy";
        case 306:
            return "306 - (Unused)";
        case 307:
            return "307 - Temporary Redirect";
        case 400:
            return "400 - Bad Request";
        case 401:
            return "401 - Unauthorized";
        case 402:
            return "402 - Payment Required";
        case 403:
            return "403 - Forbidden";
        case 404:
            return "404 - Not Found";
        case 405:
            return "405 - Method Not Allowed";
        case 406:
            return "406 - Not Acceptable";
        case 407:
            return "407 - Proxy Authentication Required";
        case 408:
            return "408 - Request Timeout";
        case 409:
            return "409 - Conflict";
        case 410:
            return "410 - Gone";
        case 411:
            return "411 - Length Required";
        case 412:
            return "412 - Precondition Failed";
        case 413:
            return "413 - Request Entity Too Large";
        case 414:
            return "414 - Request-URI Too Long";
        case 415:
            return "415 - Unsupported Media Type";
        case 416:
            return "416 - Requested Range Not Satisfiable";
        case 417:
            return "417 - Expectation Failed";
        case 500:
            return "500 - Internal Server Error";
        case 501:
            return "501 - Not Implemented";
        case 502:
            return "502 - Bad Gateway";
        case 503:
            return "503 - Service Unavailable";
        case 504:
            return "504 - Gateway Timeout";
        case 505:
            return "505 - HTTP Version Not Supported";
    }
    return statusCode + " - Unknown Status Code";
}

function logOutput(functionName, message, logType, activityFlag, capIdObj) {
    var functTitle = "logOutput(): ";

    var retVal = false;
    var levelString = "**" + logType.toUpperCase() + "** ";

    logDebug(functionName + levelString + message);

    if (activityFlag) {
        var level = "High";
        if (logType == "INFO") {
            level = "Low";
        }
        if (logType == "WARNING") {
            level = "Medium";
        }
        createAutomationLog(message, capIdObj, level);
    }
    retVal = true;

    return retVal;
}

function verifyReferenceAddress(capIdObj, childRules) {
    var functTitle = "verifyReferenceAddress(): ";

    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logOutput(functTitle, "record object parameter (capIdObj) is the wrong object class. Exiting.", "ERROR");
    }

    var crmAddresses = getRecordAddresses(capIdObj);
    var retVal = false;

    if (crmAddresses !== undefined && crmAddresses.length > 0) {
        for (var a in crmAddresses) {
            if (crmAddresses[a].refAddressId != null || crmAddresses[a].UID != null) {
                retVal = true;
            }
            if (retVal) {
                logOutput(functTitle, "Address exists on SHADOW record.", "INFO", true, capIdObj);
                return retVal;
            }
        }

        return retVal;
    }
}

function attachReferenceAddress(capIdObj, childRules) {
    var functTitle = "attachReferenceAddress(): ";

    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logOutput(functTitle, "record object parameter (capIdObj) is the wrong object class. Exiting.", "ERROR", false);
    }

    var retVal = false;

    //Retrieve the location from the SHADOW record and verify that there is a location.
    var crmAddressString = getAppSpecific("Location");
    logOutput(functTitle, "SHADOW record Location value: " + crmAddressString, "INFO", false, capIdObj);
    if (crmAddressString == "") {
        logOutput(functTitle, "Record custom field Location value is empty. Exiting.", "ERROR", true, capIdObj);
        return false;
    }

    //Parse the location into an array of address objects
    var parsedAddresses = parseAddressString(crmAddressString.toString(), childRules);
    if (parsedAddresses == undefined || parsedAddresses.length == 0) {
        logOutput(functTitle, "Unable to parse the record Location string. Exiting.", "ERROR", true, capIdObj);
        return false;
    }

    /* 
    loop through the array of address objects. If a single address is found, add a CAP comment
    and return. If multiple addresses are found, add a CAP comment and return. If no address is
    found, go to the next parsed address in the array and repeat. If the array is used up and
    no addresses found, add CAP comment and return. 
    */
    for (var i in parsedAddresses) {
        var addressSearch = [];
        logOutput(functTitle, "... searching for " + parsedAddresses[i].fullString, "INFO", false, capIdObj);
        try {
            addressSearch = getRefAddressUsingModel(parsedAddresses[i].houseNum, parsedAddresses[i].preDir, parsedAddresses[i].streetName, parsedAddresses[i].streetType, parsedAddresses[i].postDir, parsedAddresses[i].unit, parsedAddresses[i].cityName, parsedAddresses[i].state, parsedAddresses[i].zipCode, true);
        } catch (err) {
            logOutput(functTitle, " Error searching for address: " + err, "ERROR", true, capIdObj);
        }
        if (addressSearch !== undefined &&
            addressSearch.length == 1 ||
            (
                addressSearch.length > 1 &&
                childRules.Address_Parsing &&
                childRules.Address_Parsing.TakeFirstMatchWhenMultiples)) {
            //found a match! add the address to the shadow record and then return true.
            addRefAddressToRecord(addressSearch[0], capIdObj);
            syncAddressDistrictsFromRef(capIdObj);
            logOutput(functTitle, "Reference address found and added to the record.", "INFO", true, capIdObj);
            return true;
        } else if (addressSearch.length > 1) {
            var msg = "Reference address search found more than one match! Possible matches:" + '/n';
            var addrSearchLen = addressSearch.length;
            for (var j = 0; j < addrSearchLen; j++) {
                msg = addressSearch[j].getFullAddress() + '\n';
            }
            logOutput(functTitle, msg, "WARNING", true, capIdObj);
            return false;
        }
    }

    logOutput(functTitle, "Reference address search found no matches.", "INFO", true, capIdObj);
    return false;
}

function attachReferenceParcels(capIdObj, childRules) {
    var functTitle = "attachReferenceParcels(): ";
    var retVal = false;

    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logOutput(functTitle, "record object parameter (capIdObj) is the wrong object class. Exiting.", "ERROR");
    }

    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logOutput(functTitle, "record object parameter (capIdObj) is the wrong object class. Exiting.", "ERROR");
    }

    var crmAddresses = getRecordAddresses(capIdObj);

    if (crmAddresses !== undefined && crmAddresses.length > 0) {
        for (var a in crmAddresses) {
            var refAddress = refAddrModelSearch(crmAddresses[a].houseNumberStart, crmAddresses[a].streetDirection, crmAddresses[a].streetName, crmAddresses[a].streetSuffix, crmAddresses[a].streetSuffixdirection, crmAddresses[a].unitStart, crmAddresses[a].city, crmAddresses[a].state, crmAddresses[a].zip, crmAddresses[a].country, crmAddresses[a].refAddressId);
            if (refAddress !== undefined && refAddress.length > 0) {
                addRefParcelToRecord(refAddress[0], capIdObj);
            } else {
                logOutput(functTitle, "Search for reference address unsuccessful. Search result is " + refAddress, "WARNING", true, capIdObj);
            }
        }
    }

    return retVal;
}

function attachReferenceOwners(capIdObj, childRules) {
    var functTitle = "attachReferenceOwners(): ";

    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logOutput(functTitle, "record object parameter (capIdObj) is the wrong object class. Exiting.", "ERROR");
    }

    //var addOwnersResult = 

    var retVal = false;

    return retVal;
}

function copyAddressDistricts(crmRecordObj, coreRecordObj) {
    var functTitle = "copyAddressDistricts(): ";
    var getDistricts = {};

    try {
        getDistricts = aa.address.getAddressDistrictForDaily(crmRecordObj.getID1(), crmRecordObj.getID2(), crmRecordObj.getID3());
        if (getDistricts.getSuccess()) {

        }
    } catch (err) {
        logDebug(functTitle + "Error copying address districts. Message: " + err.Message);
    }
}

function copyParcelDistricts(crmRecordObj, coreRecordObj) {
    var functTitle = "copyParcelDistricts(): ";
}

// OBSOLETE
// function addAddressDistrict(addressModel, districtValue) {
//     //Set singular value (AA classic)
//     addressModel.setInspectionDistrict(districtValue);
//     aa.address.editAddress(addressModel);
//     //set multiple value (V360 address district tab)
//     try {
//         var addResult = aa.address.addAddressDistrictForDaily(addressModel.getCapID().getID1(), addressModel.getCapID().getID2(), addressModel.getCapID().getID3(), addressModel.getAddressId(), districtValue);
//         if (!addResult.getSuccess()) {
//             // logDebug("**ERROR Adding District " + districtValue + " to address #" + addressModel.getAddressId() + " : " + addResult.getErrorMessage())
//             return false;
//         } else {
//             logDebug("Successfully added district " + districtValue + " to address # " + addressModel.getAddressId());
//         }
//     } catch (addressDistEx) {
//         logDebug("Warning: could not add address district: " + addressDistEx);
//     }
// }

// function addParcelDistrict(parcelNum, districtValue, capIdObj) {
//     var apdResult = {};
//     if ("" + districtValue == "undefined")
//         return;
//     //if parcelNum is null, district is is added to all parcels on CAP

//     try {
//         if (!parcelNum) {
//             var capParcelResult = aa.parcel.getParcelandAttribute(capIdObj, null);
//             if (capParcelResult.getSuccess()) {
//                 var Parcels = capParcelResult.getOutput().toArray();
//                 for (var zz in Parcels) {
//                     apdResult = aa.parcel.addParceDistrictForDaily(capIdObj.getID1(), capIdObj.getID2(), capIdObj.getID3(), Parcels[zz].getParcelNumber(), districtValue);
//                 }
//             }
//         } else {
//             apdResult = aa.parcel.addParceDistrictForDaily(capIdObj.getID1(), capIdObj.getID2(), capIdObj.getID3(), parcelNum, districtValue);

//         }
//     } catch (err) {
//         logDebug("A JavaScript Error occurred: function addParcelDistrict: " + err.message);
//         logDebug(err.stack);
//     }
// }

/**
 * Gets all children records.
 * 
 * @param {any} recType - can be "* / * / * / *" (without the spaces)
 * @param {object} recordIdObj - the Record ID Object
 * @returns 
 */
function getRelatedRecdsDown(recType, recordIdObj) {
    try {
        var itemCap = recordIdObj;
        if (arguments.length == 2) {
            itemCap = arguments[1]; // use cap ID specified in args
        }
        var relArr = getChildren(recType, itemCap);
        var allKids = [];
        var cnt = 0;
        var i = 0;
        var m = 0;
        for (var r in relArr) {
            logDebug("kid added: " + relArr[r].getCustomID());
            allKids[cnt] = relArr[r];
            cnt++;
        }
        while (allKids[m]) {
            var thisCapId = allKids[m];
            var hierArr = getChildren(recType, thisCapId);
            for (var x in hierArr) {
                var childAlreadyThere = false;
                for (var mm in allKids)
                    if (allKids[mm] == hierArr[x]) childAlreadyThere = true;
                if (!childAlreadyThere) {
                    allKids[cnt] = hierArr[x];
                    cnt++;
                }
            }
            m++;
        }
        return allKids;
    } catch (err) {
        logDebug("getRelatedRecdsDown: Error Message: " + err.message);
        logDebug(err.stack);
    }
}

/**
 * Updates the Core SR workflow based on rules defined in CONF_CRM_INTEGRATION_RULES
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 * @example 
    var rules = {
    "ServiceRequest///": {
        "Propogation_Rules": {
            "Update_Core_WF": true,
            "Task": "Intake",
			"Set_Status": "Investigation",
			"Initial_Task":"Intake",
            "Fire_WTUA_Event": true,
            "Fire_ASA_Event":true
        }
    }
    var coreReqCapId = createChild(...)
    updateCoreSRWorkflow(capId, coreReqCapId);
 *  @param crmCapId - capId of the CRM shadow record
 *  @param coreCapId - capId of the Core Service Request
 */
function updateCoreSRWorkflow(crmRecordObj, coreRecordObj, rules) {

    //get CRM to core custom field map from CONF_CRM_INTEGRATION_RULES
    var coreRecType = getAppSpecific("Workorder Record Type", crmRecordObj);
    var coreRecTypeArr = coreRecType.split("/");
    var coreRecTypeString = coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/" + coreRecTypeArr[2] + "/" + coreRecTypeArr[3];
    if (!rules) {
        logDebug("WARNING: CRM rules have not been defined. Configure the CONF_CRM_INTEGRATION_RULES JSON to configure the CRM to Core Integration.");
        return;
    }

    var rule = findRecordTypeRule(rules, coreRecTypeArr);
    if (typeof rule !== "undefined") {
        if (rule.Update_Core_WF) {
            logDebug("Updating core record workflow.");
            if (rule.Set_Status) {
                var holdObj = capId;
                capId = coreRecordObj;
                closeTask(rule.Task, rule.Set_Status, "Auto routed request from CRM.", "Updated via script.");
                capId = holdObj;
            }
            if (rule.Fire_WTUA_Event) {
                runWTUAForWFTaskWFStatus(rule.Task, null, rule.Set_Status, coreRecordObj, '');
            }
        }
    } else {
        logDebug("CORE rules are not defined in the CONF_CRM_INTEGRATION_RULES configuration settings.");
    }
}

/**
 * Creates a new custom field on the target record and copies the data from the
 * source record.
 *
 * @param {*} vSourceCapId
 * @param {*} vTargetCapId
 * @param {*} vSourceFieldName
 * @param {*} vTargetFieldName
 * @param {*} vFieldValue
 * @returns
 */
function createASIField(vSourceCapId, vTargetCapId, vSourceFieldName, vTargetFieldName, vFieldValue) {

    //exploreObject(vTargetCapId);
    var functTitle = "createASIField(): ";
    var targetCapId = vTargetCapId;
    var targetCap = aa.cap.getCap(vTargetCapId).getOutput();
    var targetCapType = targetCap.getCapType();
    var targetCapTypeString = targetCapType.toString();
    var targetCapTypeArray = targetCapTypeString.split("/");
    var sourceASI;

    var sourceASIResult = aa.appSpecificInfo.getByCapID(vSourceCapId);

    if (sourceASIResult.getSuccess()) {
        sourceASI = sourceASIResult.getOutput();
    } else {
        logDebug("**ERROR: getting source ASI: " + sourceASIResult.getErrorMessage());
        return false;
    }

    for (var ASICount in sourceASI) {
        var thisASI = sourceASI[ASICount];
        if (vSourceFieldName == thisASI.getCheckboxDesc()) {
            thisASI.setPermitID1(targetCapId.getID1());
            thisASI.setPermitID2(targetCapId.getID2());
            thisASI.setPermitID3(targetCapId.getID3());
            thisASI.setPerType(targetCapTypeArray[1]);
            thisASI.setPerSubType(targetCapTypeArray[2]);
            thisASI.setCheckboxDesc(vTargetFieldName);
            thisASI.setChecklistComment(vFieldValue);
            aa.cap.createCheckbox(thisASI);
            logDebug("Successfully updated custom field: " + vTargetFieldName + "=" + vFieldValue);
        }
    }
}

/**
 * Removes all addresses from a record that don't have either a reference 
 * address id or a UID.
 *
 * @param {*} capIdObj
 * @returns {[}boolean}
 */
function removeTransactionAddresses(capIdObj) {
    var functTitle = "removeTransactionAddresses(): ";
    var crmAddresses = [];

    if (capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel") { } else {
        logDebug(functTitle + "capIdObj is the wrong object class. Exiting.");
        return false;
    }

    crmAddresses = getRecordAddresses(capIdObj);

    if (crmAddresses !== undefined && crmAddresses.length > 0) {
        for (var i in crmAddresses) {
            if (crmAddresses[i].refAddressId == null && crmAddresses[i].UID == null) {
                var removeAddressResult;
                try {
                    removeAddressResult = aa.address.removeAddress(capIdObj, crmAddresses[i].addressId);
                } catch (err) {
                    logDebug(functTitle + "API Error = " + err.Message);
                    return false;
                }
                if (removeAddressResult.getSuccess()) {
                    logDebug(functTitle + "removed transactional address " + crmAddresses[i].displayAddress + " from " + capIdObj);
                } else {
                    logDebug(functTitle + "unable to remove transactional address. Message = " + removeAddressResult.getErrorMessage());
                }
            }
        }
    }

    return true;
}

/**
 * OBSOLETE! Checks for a valid address created from CRM. 
 * If no address was validated, try to perform a fuzzy search with the CRM full address string.
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 */
// function validateCRMAddress(crmRecordObj, coreRecordObj, rule) {
//     var functTitle = "validateCRMAddress(): ";
//     var validatedAddressMsg = "";
//     var msg = "";

//     if (crmRecordObj.class && crmRecordObj.class == "class com.accela.aa.aamain.cap.CapIDModel") {
//         //logDebug(functTitle + "crmRecordObj is the right object class.");
//     } else {
//         logDebug(functTitle + "crmRecordObj is the wrong object class. Exiting.");
//     }

//     if (coreRecordObj.class && coreRecordObj.class == "class com.accela.aa.aamain.cap.CapIDModel") {
//         //logDebug(functTitle + "coreRecordObj is the right object class.");
//     } else {
//         logDebug(functTitle + "coreRecordObj is the wrong object class. Exiting.");
//     }

//     removeTransactionAddresses(crmRecordObj);

//     var crmAddresses = getRecordAddresses(crmRecordObj);

//     //check to see if there are addresses returned. If so, add a CAP comment and return with true.
//     if (crmAddresses !== undefined && crmAddresses.length > 0) {
//         validatedAddressMsg = "Address exists on SHADOW record.";
//         for (var a in crmAddresses) {
//             addRefAddressToRecord(crmAddresses[a], crmRecordObj);
//             addRefParcelToRecord(crmAddresses[a], crmRecordObj);
//         }
//         addParcelOwnersToRecord(crmRecordObj);

//         createAutomationLog(validatedAddressMsg, coreRecordObj);
//         logDebug(functTitle + validatedAddressMsg);
//         return true;
//     }

//     //Retrieve the location from the SHADOW record and verify that there is a location.
//     var crmAddressString = getAppSpecific("Location");
//     logDebug(functTitle + "SHADOW record Location value: " + crmAddressString);
//     if (crmAddressString == "") {
//         validatedAddressMsg = "SHADOW record Location value is empty. Exiting.";
//         createAutomationLog(validatedAddressMsg, coreRecordObj);
//         logDebug(functTitle + validatedAddressMsg);
//         return false;
//     }

//     //Parse the location into an array of address objects
//     var parsedAddresses = parseAddressString(crmAddressString.toString(), rule);
//     if (parsedAddresses == undefined || parsedAddresses.length == 0) {
//         validatedAddressMsg = "Unable to parse the SHADOW record Location string. Exiting.";
//         createAutomationLog(validatedAddressMsg, coreRecordObj);
//         logDebug(functTitle + validatedAddressMsg);
//         return false;
//     }

//     //loop through the array of address objects. If a single address is found, add a CAP comment
//     //and return. If multiple addresses are found, add a CAP comment and return. If no address is
//     //found, go to the next parsed address in the array and repeat. If the array is used up and
//     //no addresses found, add CAP comment and return.
//     for (var i in parsedAddresses) {
//         var addressSearch = [];
//         logDebug(functTitle + "... searching for " + parsedAddresses[i].fullString);
//         try {
//             addressSearch = getRefAddressUsingModel(
//                 parsedAddresses[i].houseNum,
//                 parsedAddresses[i].preDir,
//                 parsedAddresses[i].streetName,
//                 parsedAddresses[i].streetType,
//                 parsedAddresses[i].postDir,
//                 parsedAddresses[i].unit,
//                 parsedAddresses[i].cityName,
//                 parsedAddresses[i].state,
//                 parsedAddresses[i].zipCode,
//                 true);
//         } catch (err) {
//             logDebug(functTitle + " Error searching for address: " + err);
//         }

//         if (addressSearch !== undefined &&
//             addressSearch.length == 1 ||
//             (
//                 addressSearch.length > 1 &&
//                 rule.Address_Parsing &&
//                 rule.Address_Parsing.TakeFirstMatchWhenMultiples)) {
//             //found a match! add the address to the shadow record and then return true.
//             addRefAddressToRecord(addressSearch[0], crmRecordObj);
//             msg = "Reference address found and added to the SHADOW record.  ";
//             addRefParcelToRecord(addressSearch[0], crmRecordObj);
//             msg += "Reference parcel(s) found and added to the SHADOW record.  ";
//             addParcelOwnersToRecord(crmRecordObj);
//             msg += "Parcel owners found and added to the SHADOW record.";
//             createAutomationLog(msg, coreRecordObj);
//             logDebug(functTitle + msg);
//             return true;
//         } else if (addressSearch.length > 1) {
//             msg = "Reference address search found more than one match! Possible matches:" + '/n';
//             var addrSearchLen = addressSearch.length;
//             for (var j = 0; j < addrSearchLen; j++) {
//                 msg = addressSearch[j].getFullAddress() + '\n';
//             }
//             createAutomationLog(msg, coreRecordObj);
//             logDebug(functTitle + msg);
//             return false;
//         }
//     }

//     //if we get this far we didn't find anything. Log the condition and return false.
//     msg = "Reference address search found no matches.";
//     createAutomationLog(msg, coreRecordObj);
//     logDebug(functTitle + msg);
//     return false;
// }

function addParcelOwnersToRecord(capIdObj) {
    var functTitle = "addParcelOwnersToRecord(): ";
    var primaryOwner = true;
    var parcelList;
    var parcelListResult;

    //validate input
    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logDebug(functTitle + "The record parameter is the wrong object class. Exiting.");
        return false;
    }

    // Now get the parcels that were added to the record
    try {
        parcelListResult = aa.parcel.getParcelDailyByCapID(capIdObj, null);
    } catch (err) {
        logDebug(functTitle + "Unable to get the parcels attached to the record from the API. Message = " + err.Message);
        return false;
    }

    if (parcelListResult.getSuccess()) {
        parcelList = parcelListResult.getOutput();
    } else {
        logDebug(functTitle + "**ERROR** Failed to get Parcel List from API. Message: " + parcelListResult.getErrorMessage());
        return false;
    }

    //for each parcel attached to the record, retrieve the owners and add them to the record
    for (var p in parcelList) {
        var ownerListResult;
        var ownerList;

        try {
            ownerListResult = aa.owner.getOwnersByParcel(parcelList[p]);
        } catch (err) {
            logDebug(functTitle + "Unable to get the owners for the parcel by the API. Message = " + err.Message);
            return false;
        }
        //        var parcelNo = parcelList[p].getParcelNumber();
        //        var parcelUID = parcelList[p].getParcelModel().getUID();

        if (ownerListResult.getSuccess()) {
            ownerList = ownerListResult.getOutput();
        } else {
            logDebug(functTitle + "**ERROR** Failed to get Owner List from API. Message: " + ownerListResult.getErrorMessage());
            return false;
        }

        for (var o in ownerList) {
            ownerList[o].setCapID(capIdObj);
            if (primaryOwner) {
                //set the first owner as the primary owner
                ownerList[o].setPrimaryOwner("Y");
                primaryOwner = false;
            }
            var createOResult;
            try {
                createOResult = aa.owner.createCapOwnerWithAPOAttribute(ownerList[o]);
            } catch (err) {
                logOutput(functTitle, "createCapOwnerWithAPOAttribute API Error = " + err.Message, "WARNING", true, capIdObj);
            }
            if (createOResult.getSuccess())
                logDebug(functTitle + "Created CAP Owner");
            else {
                logDebug(functTitle + "**WARNING** Failed to create CAP Owner. Message: " + createOResult.getErrorMessage());
                return false;
            }
        }
    }

    return true;
}

/**
 * Takes the reference address object and searches for parcels at that 
 * address. Each parcel is added to the record object and then the 
 * reference parcel data is updated to the record and the parcel GIS objects
 * are copied to the record. First parcel attached is set as the primary
 * parcel.
 *
 * @param {object} refAddrObj
 * @param {object} capIdObj
 * @returns {boolean}
 */
function addRefParcelToRecord(refAddrObj, capIdObj) {
    var functTitle = "addRefParcelToRecord(): ";

    //validate input
    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logDebug(functTitle + "The record parameter is the wrong object class. Exiting.");
        return false;
    }

    if (!(refAddrObj.class && refAddrObj.class == "class com.accela.aa.aamain.address.RefAddressModel")) {
        logDebug(functTitle + "Reference address parameter is the wrong object class. Exiting.");
        return false;
    }

    //retrieve parcels by address and then loop through each parcel and attach to the record
    var parcelArray = retrieveParcelsByAddress(refAddrObj.houseNumberStart, refAddrObj.streetDirection, refAddrObj.streetName, refAddrObj.streetSuffix, refAddrObj.unitStart, refAddrObj.city);

    if (parcelArray !== undefined &&
        parcelArray != null &&
        parcelArray.length > 0) {
        logDebug(functTitle + "Found parcel count: " + parcelArray.length);

        //loop through the returned parcels and attach each to the record
        for (var par in parcelArray) {
            var thisParcel = parcelArray[par];
            var thisParcelModel = thisParcel.getParcelModel();
            var capParModelResult;

            if (par == "0") {
                thisParcelModel.setPrimaryParcelFlag("Y");
                logDebug(functTitle + "Set Primary flag for the first parcel.");
            }

            try {
                capParModelResult = aa.parcel.warpCapIdParcelModel2CapParcelModel(capIdObj, thisParcelModel);
            } catch (err) {
                logDebug(functTitle + "Unable to convert the parcel model to the cap parcel model from API.");
                return false;
            }

            if (capParModelResult.getSuccess()) {
                var capParModel = capParModelResult.getOutput();
                //Set the UID from ParcelModel after warp
                capParModel.setUID(capParModel.getParcelModel().getUID());
                var createPMResult;

                try {
                    createPMResult = aa.parcel.createCapParcel(capParModel);
                } catch (err) {
                    logDebug(functTitle + "Unable to create the record parcel from the API.");
                }

                if (createPMResult.getSuccess())
                    logDebug(functTitle + "Successfully created CAP Parcel for " + thisParcelModel.parcelId);
                else {
                    logDebug(functTitle + "**WARNING** Failed to create the cap Parcel. Message: " + createPMResult.getErrorMessage());
                    return false;
                }
            }
        }
    }
    updateRefParcelToCap(capIdObj);
    CopyParcelGISObjectsToRecord(capIdObj);

    return true;
}

/**
 * Creates an automation log with a comment, record object, and log level. If 
 * the passed in log level can't be matched to one of the three allowed levels
 * (High, Medium, Low) then the level is set to 'Low'.  Returns true if it
 * completes successfully. If the activity type of 'AutomationLog' exists, the
 * log is added to the activities; otherwise, it is added as a comment.
 *
 * @param {*} message
 * @param {*} capIdObj
 * @param {*} level
 * @returns
 */
function createAutomationLog(message, capIdObj, level) {
    var functTitle = "createAutomationLog(): ";
    var result;
    var comment = false;

    if (level === undefined || level == null || level == "") {
        level = "High";
    }

    switch (level.toUpperCase()) {
        case "LOW":
            level = "Low";
            break;
        case "MEDIUM":
            level = "Medium";
            break;
        case "HIGH":
            level = "High";
            break;
        default:
            level = "Low";
            break;
    }

    var date = new Date();
    var dateTimeString =
        date.getFullYear() + "-" +
        (date.getMonth() + 1) + "-" +
        date.getDate() + " " +
        date.getHours() + ":" +
        date.getMinutes() + ":" +
        date.getSeconds();

    message = dateTimeString + ': ' + message;
    if ((capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        result = createActivity("AutomationLog", level, "Completed", date, dateTimeString, message, 'ADMIN', capIdObj);
    } else {
        comment = true;
    }
    if (comment && !result) {
        logDebug(functTitle + "Unable to add an automation log. Adding a record comment instead.");
        createCapComment(message, capIdObj);
    }

    return true;
}

/**
 * Takes a standard formatted address string and parses the string into the 
 * individual address components. Returns an array of addresses from most
 * specific to least specific.
 *
 * @param {string} addressString
 * @param {object} rule
 * @returns {array}
 */
function parseAddressString(addressString, rule) {
    var functTitle = "parseAddressString(): ";
    var addresses = [];

    var parsedAddress = {
        houseNum: 0,
        preDir: "",
        streetName: "",
        streetType: "",
        postDir: "",
        unit: "",
        cityName: "",
        state: "",
        zipCode: "",
        country: "",
        get fullString() {
            var unitStr = "";
            var preDirStr = "";
            var postDirStr = "";
            var strTypeStr = "";
            var counter = 0;

            if (this.unit != "") unitStr = " " + this.unit;
            if (this.preDir != "") preDirStr = " " + this.preDir;
            if (this.postDir != "") postDirStr = " " + this.postDir;
            if (this.streetType != "") strTypeStr = " " + this.streetType;

            var tmpString = this.houseNum + preDirStr + " " + this.streetName + strTypeStr + postDirStr + unitStr + ", " + this.cityName + ", " + this.state + " " + this.zipCode + ", " + this.country;
            tmpString = tmpString.trim();
            tmpString = tmpString.replace(', ,', ',');
            while (tmpString.lastIndexOf(',') == tmpString.length - 1) {
                tmpString = tmpString.slice(0, tmpString.length - 1);
                tmpString = tmpString.trim();
                counter++;
                if (counter > 10) break;
            }
            return tmpString;
        }
    };

    var parseStreetType = true;
    var typeArray = [];

    if (rule) {
        if (rule.Address_Parsing) {
            if (typeof rule.Address_Parsing.Street_Type != "undefined") {
                parseStreetType = rule.Address_Parsing.Street_Type;
            }
            if (typeof rule.Address_Parsing.AddressTypes != "undefined") {
                typeArray = rule.Address_Parsing.AddressTypes;
            } else {
                typeArray = ["ALY", "AVE", "BLVD", "BYP", "CIR", "CT", "CV", "DR", "FR", "HWY", "LN", "LOOP", "MALL", "PL", "PLZ", "RD", "SQ", "ST", "TER", "WAY"];
            }
        }

    }

    logDebug(functTitle + "input parameter: " + addressString);

    //split string on commas for different parts of address
    var addrParts = addressString.split(',');

    //split first address part on whitespace for street address parts
    var strAddrParts = addrParts[0].split(' ');

    //get house number
    if (!isNaN(strAddrParts[0])) {
        //logDebug(functTitle + "The first part of the address array is a number.");
        parsedAddress.houseNum = parseInt(strAddrParts[0]) || 0;
        strAddrParts = spliceFn(strAddrParts, 0);
    }
    logDebug(functTitle + " houseNum: " + parsedAddress.houseNum);

    //get unit number if it is the last number in the string array
    if (!isNaN(strAddrParts[strAddrParts.length - 1])) {
        //logDebug(functTitle + "The last part of the address array is a number. Assuming it is a unit number.");
        parsedAddress.unit = strAddrParts[strAddrParts.length - 1];
        strAddrParts = spliceFn(strAddrParts, strAddrParts.length - 1);
    }
    logDebug(functTitle + "unit: " + parsedAddress.unit);

    var arrayPos;
    //get postDirectional if it matches the list of values and is the last position
    var directionalArray = ["S", "N", "E", "W", "SE", "SW", "NE", "NW", "SSE", "SSW", "NNE", "NNW"];
    for (var j = 0; j < directionalArray.length; j++) {
        arrayPos = strAddrParts.length - 1;
        if (directionalArray[j] == strAddrParts[arrayPos]) {
            parsedAddress.postDir = directionalArray[j];
            strAddrParts = spliceFn(strAddrParts, arrayPos);
        }
    }
    logDebug(functTitle + "postDir: " + parsedAddress.postDir);

    //get preDirectional if it matches the list of values and is the first position
    for (var k = 0; k < directionalArray.length; k++) {
        arrayPos = 0;
        if (directionalArray[k] == strAddrParts[arrayPos]) {
            parsedAddress.preDir = directionalArray[k];
            strAddrParts = spliceFn(strAddrParts, arrayPos);
        }
    }
    logDebug(functTitle + "preDir: " + parsedAddress.preDir);

    if (parseStreetType) {
        //get street type if it matches list of street types
        var typeArrayLen = typeArray.length;
        var strAddrPartsLen = strAddrParts.length - 1;
        for (var i = 0; i < typeArrayLen; i++) {
            if (typeArray[i] == strAddrParts[strAddrPartsLen].toUpperCase()) {
                parsedAddress.streetType = typeArray[i];
                strAddrParts = spliceFn(strAddrParts, strAddrPartsLen);
                break;
            }
        }
    }
    logDebug(functTitle + "streetType: " + parsedAddress.streetType);

    //join the remaining street part values for the street name
    parsedAddress.streetName = strAddrParts.join(' ').toUpperCase().trim();
    logDebug(functTitle + "streetName: " + parsedAddress.streetName);

    //get city
    parsedAddress.cityName = addrParts[1] || "";
    parsedAddress.cityName = parsedAddress.cityName.toUpperCase().trim();
    logDebug(functTitle + " cityName: " + parsedAddress.cityName);

    //split the state position and check if the last is numeric. If so, add it as the zip code
    //then join the remaining as the state value
    if (typeof addrParts[2] !== "undefined") {
        var addrParts2 = addrParts[2].split(' ');

        if (!isNaN(addrParts2[addrParts2.length - 1])) {
            parsedAddress.zipCode = addrParts2[addrParts2.length - 1];
            addrParts2 = spliceFn(addrParts2, addrParts2.length - 1);
        }
        logDebug(functTitle + "zipCode: " + parsedAddress.zipCode);

        parsedAddress.state = addrParts2.join(' ').toUpperCase().trim();
        logDebug(functTitle + " state: " + parsedAddress.state);
    } else {
        parsedAddress.zipCode = "";
        parsedAddress.state = "";
    }

    var country = addrParts[3] || "";
    parsedAddress.country = country.toUpperCase().trim();
    logDebug(functTitle + " country: " + country);

    addresses.push(parsedAddress);

    //remove country
    var parsed1 = Object.create(parsedAddress);
    parsed1.country = "";
    addresses.push(parsed1);

    //remove zipCode
    var parsed2 = Object.create(parsed1);
    parsed2.zipCode = "";
    addresses.push(parsed2);

    //remove state
    var parsed3 = Object.create(parsed2);
    parsed3.state = "";
    addresses.push(parsed3);

    //remove city
    var parsed4 = Object.create(parsed3);
    parsed4.cityName = "";
    addresses.push(parsed4);

    //remove unit
    var parsed5 = Object.create(parsed4);
    parsed5.unit = "";
    addresses.push(parsed5);

    //remove postDir
    var parsed6 = Object.create(parsed5);
    parsed6.postDir = "";
    addresses.push(parsed6);

    //remove preDir
    var parsed7 = Object.create(parsed6);
    parsed7.preDir = "";
    addresses.push(parsed7);

    //remove streetType
    var parsed8 = Object.create(parsed7);
    parsed8.streetType = "";
    addresses.push(parsed8);

    return addresses;
}

/**
 * Function to splice at a given position.
 *
 * @param {array} array
 * @param {number} position
 * @returns
 */
function spliceFn(array, position) {
    var arrayCount = array.length;
    var newArray = [];
    for (var i = 0; i < arrayCount; i++) {
        if (i == position) { } else {
            newArray.push(array[i]);
        }
    }
    return newArray;
}

/**
 * Updates Core SR custom fields from the shadow record custom list CRM INFO-CUSTOM
 * CRM SR custom field names must match Core SR custom field names exactly in order to sync
 * @example 
    var rules = 
    {
      "ServiceRequest/Graffiti/Graffiti/NA": {
        "customFieldMap": {
          "Where in the Public Right of Way?": "Location ROW"
        }
      }
    };
    var coreReqCapId = createChild(...)
    copyCustomFieldsFromCRM(capId, coreReqCapId);
 * @memberof WTUA:ServiceRequest/CRM/CRM/NA
 * @param crmCapId - capId of the CRM shadow record
 * @param coreCapId - capId of the Core Service Request
 * @param rules - the CRM Integration rule set
 */
function copyCustomFieldsFromCRM(crmCapId, coreCapId, rules) {
    var functionTitle = "copyCustomFieldsFromCRM: ";
    // validate parameters
    if (!crmCapId) {
        logDebug(functionTitle + "Error in function updateCustomFieldsFromCRM(): CRM CapId Object is required: " + crmCapId);
        return false;
    }
    if (!coreCapId) {
        logDebug(functionTitle + "Error in function updateCustomFieldsFromCRM(): Core CapId Object is required: " + coreCapId);
        return false;
    }

    //get CRM to core custom field map from CONF_CRM_INTEGRATION_RULES
    var coreRecType = getAppSpecific("Workorder Record Type", crmCapId);
    var coreRecTypeArr = coreRecType.split("/");
    var coreRecTypeString = coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/" + coreRecTypeArr[2] + "/" + coreRecTypeArr[3];
    if (!rules) {
        logDebug(functionTitle + "WARNING: CRM rules have not been defined. Configure the CONF_CRM_INTEGRATION_RULES JSON to configure the CRM to Core Integration.");
        return false;
    }
    var crmRules = findRecordTypeRule(rules, coreRecTypeArr);
    var customFieldMap;
    if (crmRules) {
        customFieldMap = crmRules.Custom_Field_Map;
    }

    //copy Core SR custom fields from the shadow record custom list CRM INFO-CUSTOM.
    var crmCustomFieldArray = loadASITable("CRM INFO-CUSTOM", crmCapId);
    for (var row in crmCustomFieldArray) {
        // get the value from ASIT to compare
        var crmFieldName = crmCustomFieldArray[row].Name; //logDebug("crmFieldName: " + crmFieldName);
        var crmFieldVal = crmCustomFieldArray[row].Value; //logDebug("crmFieldVal: " + crmFieldVal);

        //if a custom field mapping exists use the custom mapping, 
        //else update the Core SR custom fields that match the CRM custom fields
        var coreFieldName = crmFieldName;
        if (customFieldMap && customFieldMap[crmFieldName]) {
            coreFieldName = customFieldMap[crmFieldName];
            logDebug(functionTitle + "coreFieldName from map: " + coreFieldName);
        } else {
            logDebug(functionTitle + "attempt to map exact match");
        }
        // update the Core SR custom fields that match the CRM custom fields
        editAppSpecific(coreFieldName, crmFieldVal, coreCapId);
    }
}

/**
 * Takes the record object and reference address object and adds the reference
 * address as a record address.
 *
 * @param {object} refAddress
 * @param {object} capObj
 * @returns {boolean}
 */
function addRefAddressToRecord(refAddress, capObj) {
    var functTitle = "addRefAddressToRecord(): ";

    if (!(capObj.class && capObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logDebug(functTitle + "capObj is the wrong object class. Exiting.");
        return false;
    }
    if (!(refAddress.class && refAddress.class == "class com.accela.aa.aamain.address.RefAddressModel")) {
        logDebug(functTitle + "Reference address is the wrong object class. Exiting.");
        return false;
    }

    refAddress.setPrimaryFlag("Y");

    var addressModel = warpRefAddressModelToAddressModel(refAddress);
    var newAddrResult;
    try {
        newAddrResult = aa.address.createAddressWithAPOAttribute(capObj, addressModel);
    } catch (err) {
        logDebug(functTitle + "Error with createAddressWithAPOAttribute API. Message = " + err.Message);
        return false;
    }

    if (newAddrResult.getSuccess()) {
        var newAddr = newAddrResult.getOutput();
        logDebug(functTitle + " - Successfully added address to record: " + newAddr);
        // //get parcel for the validate address
        // var addrUID = refAddress.getUID();

        // //logDebug("Attributes: ");
        // var addrAttributes = refAddress.getAttributes();
        // var addrAttrArray;
        // if (addrAttributes && Array.isArray(addrAttributes)) {
        //     addrAttrArray = addrAttributes;
        // } else {
        //     addrAttrArray = [];
        // }

        // // get the parcel and owner using address data
        //addParceAndOwnerByAddress(capObj, refAddress.houseNumberStart, refAddress.houseNumberEnd, refAddress.streetDirection, refAddress.streetName, refAddress.streetSuffix, refAddress.unitStart, refAddress.unitEnd, refAddress.city);
        // updateRefParcelToCap(capObj);
        // 
        // copyParcelGisObjects();
    } else {
        logDebug(functTitle + "Error creating record address from reference address: " + newAddrResult.errorMesssage);
        return false;
    }
    syncAddressDistrictsFromRef(capObj);
    return true;
}

/**
 * Converts a reference address model to a record address model.
 *
 * @param {object} vRefAddressModel
 * @returns
 */
function warpRefAddressModelToAddressModel(vRefAddressModel) {
    // create an address model so we can use aa.address.createAddressWithAPOAttribute(capId, address model)
    var newAddressModel = aa.proxyInvoker.newInstance("com.accela.aa.aamain.address.AddressModel").getOutput();

    newAddressModel.setFullAddress(vRefAddressModel.getFullAddress());
    newAddressModel.setAddressLine1(vRefAddressModel.getAddressLine1());
    newAddressModel.setAddressLine2(vRefAddressModel.getAddressLine2());
    newAddressModel.setCounty(vRefAddressModel.getCounty());
    newAddressModel.setHouseNumberStart(vRefAddressModel.getHouseNumberStart());
    newAddressModel.setHouseNumberEnd(vRefAddressModel.getHouseNumberEnd());
    newAddressModel.setHouseNumberAlphaStart(vRefAddressModel.getHouseNumberAlphaStart());
    newAddressModel.setHouseNumberAlphaEnd(vRefAddressModel.getHouseNumberAlphaEnd());
    newAddressModel.setLevelPrefix(vRefAddressModel.getLevelPrefix());
    newAddressModel.setLevelNumberStart(vRefAddressModel.getLevelNumberStart());
    newAddressModel.setLevelNumberEnd(vRefAddressModel.getLevelNumberEnd());
    newAddressModel.setValidateFlag(vRefAddressModel.getValidateFlag());
    newAddressModel.setStreetDirection(vRefAddressModel.getStreetDirection());
    newAddressModel.setStreetPrefix(vRefAddressModel.getStreetPrefix());
    newAddressModel.setStreetName(vRefAddressModel.getStreetName());
    newAddressModel.setStreetSuffix(vRefAddressModel.getStreetSuffix());
    newAddressModel.setUnitType(vRefAddressModel.getUnitType());
    newAddressModel.setUnitStart(vRefAddressModel.getUnitStart());
    newAddressModel.setUnitEnd(vRefAddressModel.getUnitEnd());
    newAddressModel.setStreetSuffixdirection(vRefAddressModel.getResStreetSuffixdirection());
    newAddressModel.setCountryCode(vRefAddressModel.getCountryCode());
    newAddressModel.setCity(vRefAddressModel.getCity());
    newAddressModel.setState(vRefAddressModel.getState());
    newAddressModel.setZip(vRefAddressModel.getZip());
    newAddressModel.setRefAddressId(vRefAddressModel.getRefAddressId());
    newAddressModel.setAuditStatus("A");
    newAddressModel.setAuditID("ADMIN");
    newAddressModel.setAuditDate(aa.util.now());
    newAddressModel.setAddressType(vRefAddressModel.getAddressType()); // doesn't work, have to set it below. 
    newAddressModel.setPrimaryFlag(vRefAddressModel.getPrimaryFlag());
    newAddressModel.setAttributes(vRefAddressModel.getAttributes());

    return newAddressModel;
}

/**
 * searches for parcels matching an address and then checks the returning parcels
 * for a match with the parameters and only returns the parcels with an exact
 * match.
 *
 * @param {number} pStrNum
 * @param {string} preDir
 * @param {string} strName
 * @param {string} strType
 * @param {string} unit
 * @param {string} city
 * @returns {Array} array of matching parcel objects
 */
function retrieveParcelsByAddress(pStrNum, preDir, strName, strType, unit, city) {
    var functTitle = "retrieveParcelsByAddress(): ";
    var parcelArray = [];
    var getParcelResult = {};
    var strNum;

    //logDebug(functTitle + "Parameters = " + pStrNum + " " + preDir + " " + strName + " " + strType + " " + unit + ", " + city);

    if (isNaN(pStrNum)) {
        strNum = Number(pStrNum);
    } else {
        strNum = pStrNum;
    }

    var parcel = null;
    var addressStart = strNum || null;
    var addressEnd = null;
    var direction = preDir || null;
    var streetName = strName || null;
    var suffix = strType || null;
    var unitStart = unit || null;
    var unitEnd = null;
    var ownerName = null;
    city = city || null;

    logDebug(functTitle + "Searching for = " + addressStart + " " + direction + " " + streetName + " " + suffix + " " + unitStart + ", " + city);

    try {
        getParcelResult = aa.parcel.getParceListForAdmin(parcel, addressStart, addressEnd, direction, streetName, suffix, unitStart, unitEnd, city, ownerName);
    } catch (err) {
        logDebug(functTitle + "Error in executing the API. Message = " + err.Message);
    }

    if (getParcelResult.getSuccess()) {
        var parcelResultArray = getParcelResult.getOutput();
        for (var x in parcelResultArray) {
            //removed the check to see if the address matches the input or not.
            if (!(
                (parcelResultArray[x].RAddressModel.houseNumberStart == strNum) &&
                (parcelResultArray[x].RAddressModel.streetDirection == preDir) &&
                (parcelResultArray[x].RAddressModel.streetName == strName) &&
                (parcelResultArray[x].RAddressModel.streetSuffix == strType) &&
                (parcelResultArray[x].RAddressModel.unitStart == unit) &&
                (parcelResultArray[x].RAddressModel.city == city))
            ) {
                logDebug(functTitle + "WARNING: Parcel address: " + parcelResultArray[x].RAddressModel.fullAddress);
                logDebug(functTitle + "WARNING: Parameters: " + addressStart + " " + direction + " " + streetName + " " + suffix + " " + unitStart);
            }
            parcelArray.push(parcelResultArray[x]);
        }
    } else {
        logDebug(functTitle + "Error in retrieving parcels for the address. Message = " + getParcelResult.getErrorMessage());
        return parcelArray;
    }
    logDebug(functTitle + "Number of matching parcels retrieved: " + parcelArray.length);

    return parcelArray;
}

function addParceAndOwnerByAddress(vCapId, vAddressStart, vAddressEnd, vDirection, vStreetName, vSuffix, vUnitStart, vUnitEnd, vCity) {
    var functTitle = "addParceAndOwnerByAddress(): ";

    var parcel = null;
    var addressStart = vAddressStart || null;
    var addressEnd = vAddressEnd || null;
    var direction = vDirection || null;
    var streetName = vStreetName || null;
    var suffix = vSuffix || null;
    var unitStart = vUnitStart || null;
    var unitEnd = vUnitEnd || null;
    var city = vCity || null;
    var ownerName = null;

    var primaryOwner = true;

    //look up parcel(s) matching the address
    //  var getParcelResult = aa.parcel.getParceListForAdmin(parcel, addressStart, addressEnd, direction, streetName, suffix, unitStart, unitEnd, city, ownerName);
    // if (getParcelResult.getSuccess()) {
    /// filter to match on all passed in address components
    //loop through returned parcels and check the address for exact matches and only use the exact matches.
    //    var parcelArray = getParcelResult.getOutput();
    var parcelArray = retrieveParcelsByAddress(vAddressStart, vDirection, vStreetName, vSuffix, vUnitStart, city);
    if (parcelArray.length > 0) {

        logDebug(functTitle + "Found parcel count: " + parcelArray.length);

        //loop through the returned addresses and attach each to the record
        for (var par in parcelArray) {
            var thisParcel = parcelArray[par];
            var thisParcelModel = thisParcel.getParcelModel();

            if (par == "0") {
                thisParcelModel.setPrimaryParcelFlag("Y");
                logDebug(functTitle + "Set Primary for the first parcel");
            }

            var capParModel = aa.parcel.warpCapIdParcelModel2CapParcelModel(vCapId, thisParcelModel).getOutput();
            //Set the UID from ParcelModel after warp
            capParModel.setUID(capParModel.getParcelModel().getUID());

            var createPMResult = aa.parcel.createCapParcel(capParModel);
            if (createPMResult.getSuccess())
                logDebug(functTitle + "created CAP Parcel");
            else {
                logDebug(functTitle + "**WARNING** Failed to create the cap Parcel. Message: " + createPMResult.getErrorMessage());
            }
        }

        // Now get the parcels that were added to the record
        var parcelListResult = aa.parcel.getParcelDailyByCapID(vCapId, null);
        //var parcelListResult = aa.parcel.getParcelByCapId(vCapId, null); -- fails more spectacularly than the above statement.
        var parcelList;
        if (parcelListResult.getSuccess()) {
            parcelList = parcelListResult.getOutput();
            logDebug(functTitle + "Parcel count attached to record: " + parcelList.length);
        } else {
            logDebug(functTitle + "**ERROR** Failed to get Parcel List. Message: " + parcelListResult.getErrorMessage());
            return false;
        }

        //for each parcel attached to the record, retrieve the owners and add them to the record
        for (var thisP in parcelList) {
            var ownerListResult = aa.owner.getOwnersByParcel(parcelList[thisP]);

            var ownerList;
            if (ownerListResult.getSuccess()) {
                ownerList = ownerListResult.getOutput();
                logDebug(functTitle + "Owner count for parcel " + thisP + ": " + ownerList.length);
            } else {
                logDebug(functTitle + "**ERROR** Failed to get Owner List. Message: " + ownerListResult.getErrorMessage());
                return false;
            }

            for (var thisO in ownerList) {
                ownerList[thisO].setCapID(vCapId);
                if (primaryOwner) {
                    //set the first owner as the primary owner
                    ownerList[thisO].setPrimaryOwner("Y");
                    primaryOwner = false;
                }
                var createOResult = aa.owner.createCapOwnerWithAPOAttribute(ownerList[thisO]);

                if (createOResult.getSuccess())
                    logDebug(functTitle + "Created CAP Owner");
                else {
                    logDebug(functTitle + "**WARNING** Failed to create CAP Owner. Message: " + createOResult.getErrorMessage());
                }
            }
        }
    }

    return true;
}

/**
 * test for class
 * 
 * @param {string} title 
 * @param {[string]} arrayset 
 * @param {string} frog 
 * @returns string
 */
function testForClass(title, arrayset, frog) {
    var retVal = "";

    retVal = title;
    for (var i = 0; i < arrayset.length; i++) {
        retVal += title + arrayset + frog;
    }

    return retVal;
}

/**
 * 
 * 
 * @param {any} rules 
 * @param {any} coreRecTypeArr 
 * @returns {any} specific record type rule
 */
function findRecordTypeRule(rules, coreRecTypeArr) {
    //only return the first match
    var functTitle = "findRecordTypeRule(): ";
    var recTypeString = "";
    for (var i in coreRecTypeArr) { recTypeString = recTypeString + coreRecTypeArr[i]; if (i != (coreRecTypeArr.length - 1).toString()) { recTypeString = recTypeString + "/"; } }
    logDebug(functTitle + "Evaluating record type " + recTypeString);
    var rule;

    rule = rules["*/*/*/*"];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/*/*/*"];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/*/*"];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/" + coreRecTypeArr[2] + "/*"];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/*/" + coreRecTypeArr[2] + "/*"];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/*/" + coreRecTypeArr[2] + "/" + coreRecTypeArr[3]];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/*/*/" + coreRecTypeArr[3]];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/*/" + coreRecTypeArr[3]];
    if (rule) {
        return rule;
    }

    rule = rules[coreRecTypeArr[0] + "/" + coreRecTypeArr[1] + "/" + coreRecTypeArr[2] + "/" + coreRecTypeArr[3]];
    if (rule) {
        return rule;
    }
    return rule;
}

/**
 * 
 * 
 * @param {any} text 
 * @param {any} params 
 * @returns 
 */
function setParams(text, params) {
    if (text) {
        var keySet = params.keySet().toArray();
        for (var x in keySet) {
            var k = keySet[x];
            var key = k;
            var value = params.get(key);
            text = text.toString().replace(key, value);
        }
    } else {
        text = "";
    }
    return text;
}

/**
 * 
 * 
 * @param {any} type 
 * @param {any} commentID 
 * @param {any} params 
 * @returns 
 */
function getStandardComment(type, commentID, params) {
    var comment = "";
    var comments;
    var scBusResult = aa.proxyInvoker.newInstance("com.accela.aa.aamain.review.StandardCommentBusiness");
    if (scBusResult.getSuccess()) {
        var scBus = scBusResult.getOutput();

        var scs = scBus.getStandardCommentByType(aa.getServiceProviderCode(), type);
        if (scs) {
            var a = scs.toArray();
            for (var b in a) {
                var c = a[b];
                if (c.getDispDocumentID().toString().toUpperCase() == commentID.toUpperCase()) {
                    comment = c.getDispComment().toString();
                    //replace variables
                    if (params) {
                        comments = setParams(comments, params);
                    }
                    break;
                }
            }
        }
    }
    return comment;
}

/**
 * 
 * 
 * @param {any} parentChildArr 
 * @param {any} ASI_Group 
 * @param {any} ASI_Field 
 * @param {any} s_ASI_Value 
 */
function editASI(parentChildArr, ASI_Group, ASI_Field, s_ASI_Value) {
    for (var x in parentChildArr) {
        var y = parentChildArr[x];
        editAppSpecific(ASI_Group + ":" + ASI_Field, s_ASI_Value, getApplication(y.getCustomID()));
    }
}

/**
 * 
 * 
 * @param {any} parentChildArr 
 * @param {any} comment 
 * @param {any} params 
 */
function addRecordComments(parentChildArr, comment, params) {
    for (var x in parentChildArr) {
        var y = parentChildArr[x];

        //replace variables
        if (params) {
            comment = setParams(comment, params);
        }

        createCapComment(comment, getApplication(y.getCustomID()));
    }
}

/**
 * 
 * 
 * @param {any} pCapType 
 * @param {any} pParentCapId 
 * @param {any} excludArr 
 * @returns 
 */
function getChildrenWithExclusions(pCapType, pParentCapId, excludArr) {
    var children = [];
    var g_children = getChildren(pCapType, pParentCapId);
    for (var c in g_children) {
        var child = g_children[c];
        if (!checkIfCapTypeInCapTypeArray(child, excludArr)) {
            children.push(child);
        }
    }
    return children;
}

/**
 * 
 * 
 * @param {any} pAppType 
 * @param {any} excludArr 
 * @returns 
 */
function getParentsWithExclusions(pAppType, excludArr) {
    var parents = [];
    var g_parents = getParents(pAppType);
    for (var p in g_parents) {
        var parent = g_parents[p];
        if (!checkIfCapTypeInCapTypeArray(parent, excludArr)) {
            parents.push(parent);
        }
    }
    return parents;
}

/**
 * 
 * 
 * @param {any} c 
 * @param {any} arr 
 * @returns 
 */
function checkIfCapTypeInCapTypeArray(c, arr) {
    if (c) {
        var _c = aa.cap.getCap(c.getID1(), c.getID2(), c.getID3()).getOutput();
        if (_c) {
            var ct = _c.capType;
            if (ct) {
                for (var a in arr) {
                    var x = arr[a];
                    if (ct.toString.toUpperCase() == x.toString().toUpperCase()) {
                        return true;
                    }
                }
            }
        }

    }
    return false;
}

/**
 * 
 * 
 * @param {any} params 
 */
function addPropogationParams(params) {
    //initialize internal variables
    var vAppTypeString = "";
    var vParentCapId = "";
    var vCapStatus = "";

    //check to see if global variables are populated. Set internal variables only if externals exist.
    if (typeof appTypeString !== 'undefined') {
        vAppTypeString = appTypeString;
    }
    if (typeof capStatus !== 'undefined') {
        vCapStatus = capStatus;
    }
    if (typeof parentCapId !== 'undefined') {
        vParentCapId = parentCapId;
    }

    //add values to parameter list.
    addParameter(params, "$$appTypeString$$", vAppTypeString);
    addParameter(params, "$$capStatus$$", vCapStatus);
    addParameter(params, "$$parentCapId$$", vParentCapId);

    getRecordParams4Notification(params);
    getPrimaryAddressLineParam4Notification(params);
    getPrimaryOwnerParams4Notification(params);
}

/**
 * Takes the parameter capIdObj and sets the current capId variable, copies
 * the GIS objects from the parcels, and then sets the capId back to the 
 * original value.
 *
 * @param {object} capIdObj
 * 
 * @returns
 */
function CopyParcelGISObjectsToRecord(capIdObj) {
    var functTitle = "CopyParcelGISObjectsToRecord(): ";
    var holdCapIdObj = capId;
    capId = capIdObj;

    try {
        copyParcelGisObjects();
    } catch (err) {
        logDebug(functTitle + "**ERROR** Unable to copy parcel GIS objects. Message: " + err.Message);
    }

    capId = holdCapIdObj;

    return;
}

/**
 * 
 * 
 * @param {any} notifications 
 * @param {any} c 
 * @param {any} params 
 */
function propogationNotification(notifications, c, params) {
    var functTitle = "propogationNotification(): ";
    var _capID = capId;
    if (c) {
        capId = c;
    }
    for (var x in notifications) {
        var n = notifications[x];
        var from = n.From;
        var temp = n.Notification_Template;
        var cc = n.CC;
        var to = "";

        if (!params) {
            params = aa.util.newHashtable();
            addPropogationParams(params);
        }

        for (var t in n.To_ContactTypes) {
            var ct = n.To_ContactTypes[t];
            var par = params;
            getContactParams4Notification(par, ct);
            to = params.get("$$" + ct.toLowerCase() + "Email$$");
            if (to) {
                sendNotification(from, to, cc, temp, par, null);
                logOutput(functTitle, "Notification sent to " + to, "INFO", false, capId);
            }
            to = "";
        }
    }
    capId = _capID;
}

/**
 * returns true if value matches any of the following arguments
 * 
 * @param {any} eVal 
 * @param {any} argArray 
 * @returns 
 */
function _matches(eVal, argArray) {
    for (var i in argArray) {
        var x = argArray[i];
        if (x == eVal) {
            return true;
        }
    }
    return false;
}

/**
 * This function is designed to run the WorkflowTaskUpdateAfter (WTUA) script actions for the CapId provided.
 * 
 * @example runWTUAForWFTaskWFStatus('PRMT_TRADE','Application Acceptance','Accepted',capId)
 * 
 * @param {string} vTaskName - Name of task to run the event for.
 * @param {string} vProcessCode - Workflow process that contains the task
 * @param {string} vStatus - Status to rqun the event for
 * @param {object} vCapId - CapId object
 * @param {string} vComment - Comment text.
 * @returns 
 */
function runWTUAForWFTaskWFStatus(vTaskName, vProcessCode, vStatus, vCapId, vComment) {

    var functTitle = "runWTUAForWFTaskWFStatus(): ";
    logDebug(functTitle + "Parameters: /n vTaskName = " + vTaskName + "/n vProcessCode = " + vProcessCode + "/n vStatus = " + vStatus + "/n vCapId = " + vCapId + "/n vComment = " + vComment);
    //Set Variables
    //Save the existing system variables so that they can be reset after the function
    var pvScriptName = vScriptName;
    var pvEventName = vEventName;
    var pprefix = ((typeof prefix === 'undefined') ? null : prefix);
    var pcapId = capId;
    var pcap = cap;
    var pcapIDString = capIDString;
    var pappTypeResult = appTypeResult;
    var pappTypeString = appTypeString;
    var pappTypeArray = appTypeArray;
    var pcapName = capName;
    var pcapStatus = capStatus;
    var pfileDateObj = fileDateObj;
    var pfileDate = fileDate;
    var pfileDateYYYYMMDD = fileDateYYYYMMDD;
    var pparcelArea = parcelArea;
    var pestValue = estValue;
    var pbalanceDue = balanceDue;
    var phouseCount = houseCount;
    var pfeesInvoicedTotal = feesInvoicedTotal;
    var pcapDetail = capDetail;
    var pAInfo = AInfo;
    var ppartialCap;
    if (typeof (partialCap) !== "undefined") {
        ppartialCap = partialCap;
    } else {
        ppartialCap = null;
    }
    var pparentCapId;
    if (typeof (parentCapId) !== "undefined") {
        pparentCapId = parentCapId;
    } else {
        pparentCapId = null;
    }
    var pCreatedByACA;
    if (typeof (CreatedByACA) !== "undefined") {
        pCreatedByACA = CreatedByACA;
    } else {
        CreatedByACA = 'N';
    }

    //WTUA Specific variables.
    var pwfTask = ((typeof wfTask === 'undefined') ? null : wfTask);
    var pwfTaskObj = ((typeof wfTaskObj === 'undefined') ? null : wfTaskObj);
    var pwfStatus = ((typeof wfStatus === 'undefined') ? null : wfStatus);
    var pwfDate = ((typeof wfDate === 'undefined') ? null : wfDate);
    var pwfDateMMDDYYYY = ((typeof wfDateMMDDYYYY === 'undefined') ? null : wfDateMMDDYYYY);
    var pwfProcessID = ((typeof wfProcessID === 'undefined') ? null : wfProcessID);
    var pwfStep = ((typeof wfStep === 'undefined') ? null : wfStep);
    var pwfComment = ((typeof wfComment === 'undefined') ? null : wfComment);
    var pwfNote = ((typeof wfNote === 'undefined') ? null : wfNote);
    var pwfDue = ((typeof wfDue === 'undefined') ? null : wfDue);
    var pwfHours = ((typeof wfHours === 'undefined') ? null : wfHours);
    var pwfProcess = ((typeof wfProcess === 'undefined') ? null : wfProcess);
    var pwfObj = ((typeof wfObj === 'undefined') ? null : wfObj);
    var pwfStaffUserID = ((typeof wfStaffUserID === 'undefined') ? null : wfStaffUserID);
    var ptimeAccountingArray = ((typeof timeAccountingArray === 'undefined') ? null : timeAccountingArray);
    var pwfTimeBillable = ((typeof wfTimeBillable === 'undefined') ? null : wfTimeBillable);
    var pwfTimeOT = ((typeof wfTimeOT === 'undefined') ? null : wfTimeOT);
    var ptimeLogModel = ((typeof timeLogModel === 'undefined') ? null : timeLogModel);
    var ptimeLogSeq = ((typeof timeLogSeq === 'undefined') ? null : timeLogSeq);
    var pdateLogged = ((typeof dateLogged === 'undefined') ? null : dateLogged);
    var pstartTime = ((typeof startTime === 'undefined') ? null : startTime);
    var pendTime = ((typeof endTime === 'undefined') ? null : endTime);
    var ptimeElapsedHours = ((typeof timeElapsedHours === 'undefined') ? null : timeElapsedHours);
    var ptimeElapsedMin = ((typeof timeElapsedMin === 'undefined') ? null : timeElapsedMin);

    //Run simulate the WTUA event for the child record
    logDebug("<br>***************************************");
    logDebug("***Begin WTUA Sim");

    vScriptName = "function: runWTUAForWFTaskWFStatus";
    vEventName = "WorkflowTaskUpdateAfter";

    prefix = 'WTUA';

    //Clear global variables so that they can be set with the supplied
    capId = null;
    cap = null;
    capIDString = "";
    appTypeResult = null;
    appTypeString = "";
    appTypeArray = [];
    capName = null;
    capStatus = null;
    fileDateObj = null;
    fileDate = null;
    fileDateYYYYMMDD = null;
    parcelArea = 0;
    estValue = 0;
    balanceDue = 0;
    houseCount = 0;
    feesInvoicedTotal = 0;
    capDetail = "";
    AInfo = [];
    partialCap = false;
    parentCapId = null;
    CreatedByACA = 'N';

    //Clear event specific variables;
    //wfTask = null;
    wfTaskObj = null;
    wfStatus = null;
    wfDate = null;
    wfDateMMDDYYYY = null;
    wfProcessID = null;
    wfStep = null;
    wfComment = null;
    wfNote = null;
    wfDue = null;
    wfHours = null;
    wfProcess = null;
    wfObj = null;
    wfStaffUserID = null;
    timeAccountingArray = null;
    wfTimeBillable = null;
    wfTimeOT = null;
    timeLogModel = null;
    timeLogSeq = null;
    dateLogged = null;
    startTime = null;
    endTime = null;
    timeElapsedHours = null;
    timeElapsedMin = null;

    //Set capId to the vCapId variable provided
    var holdId = capId;
    capId = vCapId;
    //Update global variables based on child capId
    if (capId !== null) {
        try {
            parentCapId = pcapId;
            servProvCode = capId.getServiceProviderCode();
            capIDString = capId.getCustomID();
            cap = aa.cap.getCap(capId).getOutput();
            appTypeResult = cap.getCapType();
            appTypeString = appTypeResult.toString();
            appTypeArray = appTypeString.split("/");
            if (appTypeArray[0].substr(0, 1) != "_") {
                var currentUserGroupObj = aa.userright.getUserRight(appTypeArray[0], currentUserID).getOutput();
                if (currentUserGroupObj)
                    currentUserGroup = currentUserGroupObj.getGroupName();
            }
            capName = cap.getSpecialText();
            capStatus = cap.getCapStatus();
            partialCap = !cap.isCompleteCap();
            fileDateObj = cap.getFileDate();
            fileDate = "" + fileDateObj.getMonth() + "/" + fileDateObj.getDayOfMonth() + "/" + fileDateObj.getYear();
            fileDateYYYYMMDD = dateFormatted(fileDateObj.getMonth(), fileDateObj.getDayOfMonth(), fileDateObj.getYear(), "YYYY-MM-DD");
            var valobj = aa.finance.getContractorSuppliedValuation(capId, null).getOutput();
            if (valobj.length) {
                estValue = valobj[0].getEstimatedValue();
                calcValue = valobj[0].getCalculatedValue();
                feeFactor = valobj[0].getbValuatn().getFeeFactorFlag();
            }

            var capDetailObjResult = aa.cap.getCapDetail(capId);
            if (capDetailObjResult.getSuccess()) {
                capDetail = capDetailObjResult.getOutput();
                houseCount = capDetail.getHouseCount();
                feesInvoicedTotal = capDetail.getTotalFee();
                balanceDue = capDetail.getBalance();
            }
            loadAppSpecific(AInfo);
            loadTaskSpecific(AInfo);
            loadParcelAttributes(AInfo);
            loadASITables();

            CreatedByACA = 'N';

            logDebug("<B>EMSE Script Results for " + capIDString + "</B>");
            logDebug("capId = " + capId.getClass());
            logDebug("cap = " + cap.getClass());
            logDebug("currentUserID = " + currentUserID);
            logDebug("currentUserGroup = " + currentUserGroup);
            logDebug("systemUserObj = " + systemUserObj.getClass());
            logDebug("appTypeString = " + appTypeString);
            logDebug("capName = " + capName);
            logDebug("capStatus = " + capStatus);
            logDebug("fileDate = " + fileDate);
            logDebug("fileDateYYYYMMDD = " + fileDateYYYYMMDD);
            logDebug("sysDate = " + sysDate.getClass());
            logDebug("parcelArea = " + parcelArea);
            logDebug("estValue = " + estValue);
            logDebug("calcValue = " + calcValue);
            logDebug("feeFactor = " + feeFactor);

            logDebug("houseCount = " + houseCount);
            logDebug("feesInvoicedTotal = " + feesInvoicedTotal);
            logDebug("balanceDue = " + balanceDue);
        } catch (err) {
            logOutput(functTitle, "Unable to execute the ApplicationSubmitAfter (ASA) event due to an error setting the variables from the environment", "WARNING", true, vCapId);
            return;
        }
    }

    //set WTUA specific variables
    wfTask = vTaskName; // Workflow Task Triggered event
    wfStatus = vStatus; // Status of workflow that triggered event
    wfComment = vComment;
    wfDate = sysDate.getYear() + '-' + sysDate.getMonth() + '-' + sysDate.getDayOfMonth(); // date of status of workflow that triggered event
    wfDateMMDDYYYY = wfDate.substr(5, 2) + "/" + wfDate.substr(8, 2) + "/" + wfDate.substr(0, 4); // date of status of workflow that triggered event in format MM/DD/YYYY
    // Go get other task details
    wfObj = aa.workflow.getTasks(capId).getOutput();
    for (var i in wfObj) {
        fTask = wfObj[i];
        logDebug("fTask.getTaskDescription():" + fTask.getTaskDescription());
        logDebug("fTask.getProcessCode():" + fTask.getProcessCode());
        if (fTask.getTaskDescription().toString().toUpperCase() == wfTask.toString().toUpperCase()) {
            wfStep = fTask.getStepNumber();
            wfProcess = fTask.getProcessCode();
            wfProcessID = fTask.getProcessID();
            wfNote = fTask.getDispositionNote();
            wfDue = fTask.getDueDate();
            wfHours = fTask.getHoursSpent();
            wfTaskObj = fTask;
        }
    }
    if (!wfTaskObj) {
        logDebug("WARNING: Could not find WF Task: " + wfTask + " on the record: " + capIDString);
        return false;
    }
    logDebug("wfTask = " + wfTask);
    logDebug("wfTaskObj = " + wfTaskObj.getClass());
    logDebug("wfStatus = " + wfStatus);
    logDebug("wfDate = " + wfDate);
    logDebug("wfDateMMDDYYYY = " + wfDateMMDDYYYY);
    logDebug("wfStep = " + wfStep);
    logDebug("wfComment = " + wfComment);
    logDebug("wfProcess = " + wfProcess);
    logDebug("wfProcessID = " + wfProcessID);
    logDebug("wfNote = " + wfNote);

    /* Added for version 1.7 */
    wfStaffUserID = aa.env.getValue("StaffUserID");
    timeAccountingArray = [];
    if (aa.env.getValue("TimeAccountingArray") != "") {
        timeAccountingArray = aa.env.getValue("TimeAccountingArray");
    }
    wfTimeBillable = aa.env.getValue("Billable");
    wfTimeOT = aa.env.getValue("Overtime");

    logDebug("wfStaffUserID = " + wfStaffUserID);
    logDebug("wfTimeBillable = " + wfTimeBillable);
    logDebug("wfTimeOT = " + wfTimeOT);
    logDebug("wfHours = " + wfHours);

    if (timeAccountingArray != null || timeAccountingArray != '') {
        for (var j = 0; j < timeAccountingArray.length; j++) {
            timeLogModel = timeAccountingArray[j];
            timeLogSeq = timeLogModel.getTimeLogSeq();
            dateLogged = timeLogModel.getDateLogged();
            startTime = timeLogModel.getStartTime();
            endTime = timeLogModel.getEndTime();
            timeElapsedHours = timeLogModel.getTimeElapsed().getHours();
            timeElapsedMin = timeLogModel.getTimeElapsed().getMinutes();

            logDebug("TAtimeLogSeq = " + timeLogSeq);
            logDebug("TAdateLogged = " + dateLogged);
            logDebug("TAstartTime = " + startTime);
            logDebug("TAendTime = " + endTime);
            logDebug("TAtimeElapsedHours = " + timeElapsedHours);
            logDebug("TAtimeElapsedMin = " + timeElapsedMin);
        }
    }
    //

    //Run WTUA scripts for the variables provided
    //populate the environment variables for task and status 
    var tmpEnvTask = aa.env.getValue("wfTask");
    var tmpEnvStatus = aa.env.getValue("wfStatus");
    var tmpEnvComment = aa.env.getValue("wfComment");
    var tmpEnvProcess = aa.env.getValue("wfProcess");

    aa.env.setValue("wfTask", vTaskName);
    aa.env.setValue("wfStatus", vStatus);
    aa.env.setValue("wfComment", vComment);
    aa.env.setValue("wfProcess", vProcessCode);

    doScriptActions();

    //clear task and status environment variables
    aa.env.setValue("wfTask", tmpEnvTask);
    aa.env.setValue("wfStatus", tmpEnvStatus);
    aa.env.setValue("wfComment", tmpEnvComment);
    aa.env.setValue("wfProcess", tmpEnvProcess);

    //Reset global variables to the original records
    vScriptName = pvScriptName;
    vEventName = pvEventName;
    prefix = pprefix;
    capId = pcapId;
    cap = pcap;
    capIDString = pcapIDString;
    appTypeResult = pappTypeResult;
    appTypeString = pappTypeString;
    appTypeArray = pappTypeArray;
    capName = pcapName;
    capStatus = pcapStatus;
    fileDateObj = pfileDateObj;
    fileDate = pfileDate;
    fileDateYYYYMMDD = pfileDateYYYYMMDD;
    parcelArea = pparcelArea;
    estValue = pestValue;
    feesInvoicedTotal = pfeesInvoicedTotal;
    balanceDue = pbalanceDue;
    houseCount = phouseCount;
    feesInvoicedTotal = pfeesInvoicedTotal;
    capDetail = pcapDetail;
    AInfo = pAInfo;
    partialCap = ppartialCap;
    parentCapId = pparentCapId;
    CreatedByACA = pCreatedByACA;

    //Reset WTUA Specific variables.
    wfTask = pwfTask;
    wfTaskObj = pwfTaskObj;
    wfStatus = pwfStatus;
    wfDate = pwfDate;
    wfDateMMDDYYYY = pwfDateMMDDYYYY;
    wfProcessID = pwfProcessID;
    wfStep = pwfStep;
    wfComment = pwfComment;
    wfNote = pwfNote;
    wfDue = pwfDue;
    wfHours = pwfHours;
    wfProcess = pwfProcess;
    wfObj = pwfObj;
    wfStaffUserID = pwfStaffUserID;
    timeAccountingArray = ptimeAccountingArray;
    wfTimeBillable = pwfTimeBillable;
    wfTimeOT = pwfTimeOT;
    timeLogModel = ptimeLogModel;
    timeLogSeq = ptimeLogSeq;
    dateLogged = pdateLogged;
    startTime = pstartTime;
    endTime = pendTime;
    timeElapsedHours = ptimeElapsedHours;
    timeElapsedMin = ptimeElapsedMin;
    capId = holdId;
    logDebug("***End WTUA Sim");
    logDebug("<br>***************************************");


}

//new functions not yet part of the standard installation

/**
 * Returns an array of address objects for the record.
 * 
 * @returns {array} address object array.
 */
function getRecordAddresses(capIdObj) {
    var functTitle = "getRecordAddresses(): ";

    var addResult = aa.address.getAddressByCapId(capIdObj);

    if (addResult.getSuccess()) {
        var addArray = addResult.getOutput();
        return addArray;
    } else {
        logDebug("Could not return address: " + addResult.getErrorMessage());
        return [];
    }
    logDebug("Could not find any addresses");

    return [];
}

/**
 * Updates the record description of the current record.
 * @example
    editRecordDescription(crmRequestDesc, coreReqCapId);
 * @memberof INCLUDES_CUSTOM
 *  @param description - Enter the updated record description.
 *  @param capId - Optional capId object
 * @return {boolean} - flag indicating success or failure.
 */
function editRecordDescription(description) {

    var itemCap = capId;
    if (arguments.length > 1) itemCap = arguments[1];

    var coreWorkDescScriptModel = aa.cap.getCapWorkDesByPK(itemCap).getOutput();
    var coreWorkDescModel = coreWorkDescScriptModel.getCapWorkDesModel();
    coreWorkDescModel.setDescription(description);
    var editCoreDescResult = aa.cap.editCapWorkDes(coreWorkDescModel);
    if (editCoreDescResult.getSuccess()) {
        logDebug("Successfully updated core SR description: " + description);
        return true;
    } else {
        logDebug("Failed to update core SR description: " + editCoreDescResult.getErrorMessage());
        return false;
    }
}


/**
 *  Copies all record comments from source to target record.
 *  @memberof INCLUDES_CUSTOM
 *  @param vCapId - capIdModel of the source record 
 *  @param vTargetId - capIdModel of the target record
 */
function copyRecordComments(vCapId, vTargetId) {

    try {
        //create commentScriptModel to get existing comments
        var capCommentScriptModel = aa.cap.createCapCommentScriptModel();
        capCommentScriptModel.setCapIDModel(vCapId);
        capCommentScriptModel.setCommentType("APP LEVEL COMMENT");
        var capCommentModel = capCommentScriptModel.getCapCommentModel();

        // get comments from source capId
        var getCommentResult = aa.cap.getCapComment(capCommentModel);
        if (getCommentResult.getSuccess()) {
            var comments = getCommentResult.getOutput();
            for (var c in comments) {
                var comment = comments[c];
                logDebug("Comment Text: " + comment.getText());
                logDebug("Comment Audit User: " + comment.getAuditUser());
                logDebug("Comment Audit Date: " + comment.getAuditDate());

                //copy the comment to the target record
                capCommentModel = capCommentScriptModel.getCapCommentModel();
                capCommentModel.setCapIDModel(vTargetId);
                capCommentModel.setCommentType("APP LEVEL COMMENT");
                capCommentModel.setSynopsis("");
                capCommentModel.setText(comment.getText());
                capCommentModel.setAuditUser(comment.getAuditUser());
                capCommentModel.setAuditStatus("A");

                capCommentModel.setAuditDate(convertDate(comment.getAuditDate()));
                var copyCommentResult = aa.cap.createCapComment(capCommentModel);
                if (copyCommentResult.getSuccess()) {
                    logDebug("Comment copied successfully");
                } else {
                    logDebug("Error copying comment: " + copyCommentResult.getErrorMessage());
                    return false;
                }
            }
        }

    } catch (err) {
        logDebug("**ERROR in copyRecordComments(): " + err);
        return false;
    }
}


/**
 *  Copies all attachments between two records.
 *  @memberof INCLUDES_CUSTOM
 *  @param pFromCapId - capIdModel of the source record
 *  @param pToCapId - capIdModel of the target record
 */
function copyDocuments(pFromCapId, pToCapId) {

    //Copies all attachments (documents) from pFromCapId to pToCapId
    var vFromCapId = pFromCapId;
    var vToCapId = pToCapId;
    var categoryArray = [];

    // third optional parameter is comma delimited list of categories to copy.
    if (arguments.length > 2) {
        categoryList = arguments[2];
        categoryArray = categoryList.split(",");
    }

    var capDocResult = aa.document.getDocumentListByEntity(capId, "CAP");
    if (capDocResult.getSuccess()) {
        if (capDocResult.getOutput().size() > 0) {
            for (var docInx = 0; docInx < capDocResult.getOutput().size(); docInx++) {
                var documentObject = capDocResult.getOutput().get(docInx);
                currDocCat = "" + documentObject.getDocCategory();
                if (categoryArray.length == 0 || exists(currDocCat, categoryArray)) {
                    // download the document content
                    var useDefaultUserPassword = true;
                    //If useDefaultUserPassword = true, there is no need to set user name & password, but if useDefaultUserPassword = false, we need define EDMS user name & password.
                    var EMDSUsername = null;
                    var EMDSPassword = null;
                    var downloadResult = aa.document.downloadFile2Disk(documentObject, documentObject.getModuleName(), EMDSUsername, EMDSPassword, useDefaultUserPassword);
                    var path;
                    if (downloadResult.getSuccess()) {
                        path = downloadResult.getOutput();
                    }
                    var tmpEntId = vToCapId.getID1() + "-" + vToCapId.getID2() + "-" + vToCapId.getID3();
                    documentObject.setDocumentNo(null);
                    documentObject.setCapID(vToCapId);
                    documentObject.setEntityID(tmpEntId);

                    // Open and process file
                    try {
                        // put together the document content - use java.io.FileInputStream
                        var newContentModel = aa.document.newDocumentContentModel().getOutput();
                        inputstream = new java.io.FileInputStream(path);
                        newContentModel.setDocInputStream(inputstream);
                        documentObject.setDocumentContent(newContentModel);
                        var newDocResult = aa.document.createDocument(documentObject);
                        if (newDocResult.getSuccess()) {
                            newDocResult.getOutput();
                            logDebug("Successfully copied document: " + documentObject.getFileName());
                        } else {
                            logDebug("Failed to copy document: " + documentObject.getFileName());
                            logDebug(newDocResult.getErrorMessage());
                        }
                    } catch (err) {
                        logDebug("Error copying document: " + err.message);
                        return false;
                    }
                }
            } // end for loop
        }
    }
}

/**
 * This function will now check for the presence of a standard choice 
 * "REF_CONTACT_CREATION_RULES". 
 * This setting will determine if the reference contact will be created, as well
 *  as the contact type that the reference contact will be created with.  If 
 * this setting is configured, the contactTypeArray parameter will be ignored.   
 * 
 * The "Default" in this standard choice determines the default action of all 
 * contact types.   Other types can be configured separately.   
 * Each contact type can be set to "I" (create ref as individual), "O" (create 
 * ref as organization), "F" (follow the indiv/org flag on the cap contact), "D" 
 * (Do not create a ref contact), and "U" (create ref using transaction contact type).
 * 
 * @param {any} pCapId 
 * @param {any} contactTypeArray is either null (all), or an array or contact 
 * types to process
 * @param {any} ignoreAttributeArray is either null (none), or an array of 
 * attributes to ignore when creating a REF contact
 * @param {any} replaceCapContact not implemented yet
 * @param {any} overwriteRefContact -  if true, will refresh linked ref 
 * contact with CAP contact data
 * @param {any} refContactExists is a function for REF contact comparisons.
 */
function createRefContactsFromCapContactsAndLink(pCapId, contactTypeArray, ignoreAttributeArray, replaceCapContact, overwriteRefContact, refContactExists) {
    var standardChoiceForBusinessRules = "REF_CONTACT_CREATION_RULES";

    var ingoreArray = [];
    var r;
    var xx;
    var ai;
    var a;
    if (arguments.length > 1) ignoreArray = arguments[1];

    var defaultContactFlag = lookup(standardChoiceForBusinessRules, "Default");

    var c = aa.people.getCapContactByCapID(pCapId).getOutput();
    var cCopy = aa.people.getCapContactByCapID(pCapId).getOutput(); // must have two working datasets
    var refPeopleId;
    for (var i in c) {
        var ruleForRefContactType = "U"; // default behavior is create the ref contact using transaction contact type
        var con = c[i];

        var p = con.getPeople();

        var contactFlagForType = lookup(standardChoiceForBusinessRules, p.getContactType());

        if (!defaultContactFlag && !contactFlagForType) // standard choice not used for rules, check the array passed
        {
            if (contactTypeArray && !exists(p.getContactType(), contactTypeArray))
                continue; // not in the contact type list.  Move along.
        }

        if (!contactFlagForType && defaultContactFlag) // explicit contact type not used, use the default
        {
            ruleForRefContactType = defaultContactFlag;
        }

        if (contactFlagForType) // explicit contact type is indicated
        {
            ruleForRefContactType = contactFlagForType;
        }

        if (ruleForRefContactType.equals("D"))
            continue;

        var refContactType = "";

        switch (ruleForRefContactType) {
            case "U":
                refContactType = p.getContactType();
                break;
            case "I":
                refContactType = "Individual";
                break;
            case "O":
                refContactType = "Organization";
                break;
            case "F":
                if (p.getContactTypeFlag() && p.getContactTypeFlag().equals("organization"))
                    refContactType = "Organization";
                else
                    refContactType = "Individual";
                break;
        }

        var refContactNum = con.getCapContactModel().getRefContactNumber();

        if (refContactNum) // This is a reference contact.   Let's refresh or overwrite as requested in parms.
        {
            if (overwriteRefContact) {
                p.setContactSeqNumber(refContactNum); // set the ref seq# to refresh
                p.setContactType(refContactType);

                a = p.getAttributes();

                if (a) {
                    ai = a.iterator();
                    while (ai.hasNext()) {
                        xx = ai.next();
                        xx.setContactNo(refContactNum);
                    }
                }

                r = aa.people.editPeopleWithAttribute(p, p.getAttributes());

                if (!r.getSuccess())
                    logDebug("WARNING: couldn't refresh reference people : " + r.getErrorMessage());
                else
                    logDebug("Successfully refreshed ref contact #" + refContactNum + " with CAP contact data");
            }

            if (replaceCapContact) {
                // To Be Implemented later.   Is there a use case?
            }

        } else // user entered the contact freehand.   Let's create or link to ref contact.
        {
            var ccmSeq = p.getContactSeqNumber();

            var existingContact = refContactExists(p); // Call the custom function to see if the REF contact exists

            p = cCopy[i].getPeople(); // get a fresh version, had to mangle the first for the search

            if (existingContact) // we found a match with our custom function.  Use this one.
            {
                refPeopleId = existingContact;
            } else // did not find a match, let's create one
            {

                a = p.getAttributes();

                if (a) {
                    //
                    // Clear unwanted attributes
                    ai = a.iterator();
                    while (ai.hasNext()) {
                        xx = ai.next();
                        if (ignoreAttributeArray && exists(xx.getAttributeName().toUpperCase(), ignoreAttributeArray))
                            ai.remove();
                    }
                }

                p.setContactType(refContactType);
                r = aa.people.createPeopleWithAttribute(p, a);

                if (!r.getSuccess()) {
                    logDebug("WARNING: couldn't create reference people : " + r.getErrorMessage());
                    continue;
                }

                // createPeople is nice and updates the sequence number to the ref seq
                p = cCopy[i].getPeople();
                refPeopleId = p.getContactSeqNumber();

                logDebug("Successfully created reference contact #" + refPeopleId);

                // Need to link to an existing public user.
                var getUserResult = aa.publicUser.getPublicUserByEmail(con.getEmail());
                if (getUserResult.getSuccess() && getUserResult.getOutput()) {
                    var userModel = getUserResult.getOutput();
                    logDebug("createRefContactsFromCapContactsAndLink: Found an existing public user: " + userModel.getUserID());

                    if (refPeopleId) {
                        logDebug("createRefContactsFromCapContactsAndLink: Linking this public user with new reference contact : " + refPeopleId);
                        aa.licenseScript.associateContactWithPublicUser(userModel.getUserSeqNum(), refPeopleId);
                    }
                }
            }

            // now that we have the reference Id, we can link back to reference
            var ccm = aa.people.getCapContactByPK(pCapId, ccmSeq).getOutput().getCapContactModel();

            ccm.setRefContactNumber(refPeopleId);
            r = aa.people.editCapContact(ccm);

            if (!r.getSuccess()) {
                logDebug("WARNING: error updating cap contact model : " + r.getErrorMessage());
            } else {
                logDebug("Successfully linked ref contact " + refPeopleId + " to cap contact " + ccmSeq);
            }


        } // end if user hand entered contact 
    } // end for each CAP contact
}

/**
 * This function will be passed as a parameter to the 
 * createRefContactsFromCapContactsAndLink function. The function takes a single
 * peopleModel as a parameter, and will return the sequence number of the first
 * G6Contact result returns null if there are no matches
 * 
 * Best Practice Template (BPT) version uses the following algorithm:
 * 1. Match on SSN/FEIN if either exist
 * 2. else, match on Email Address if it exists
 * 3. else, match on First, Middle, Last Name combined with birthdate if all exist
 * 
 * This function can use attributes if desired
 * 
 * @param {object} peop people model object
 * @returns {int} contact sequence number.
 */
function comparePeopleStandard(peop) {
    var functTitle = "comparePeopleStandard(): ";
    var qryPeople;
    var peopResult;
    var r;
    var retVal = "";

    if (peop.getSocialSecurityNumber() || peop.getFein()) {
        try {
            qryPeople = aa.people.createPeopleModel().getOutput().getPeopleModel();
        } catch (err) {
            logOutput(functTitle, "createPeopleModel API Error = " + err.Message, "ERROR", false, null);
        }

        logDebug("we have a SSN " + peop.getSocialSecurityNumber() + " or FEIN, checking on that");
        qryPeople.setSocialSecurityNumber(peop.getSocialSecurityNumber());
        qryPeople.setFein(peop.getFein());

        try {
            r = aa.people.getPeopleByPeopleModel(qryPeople);
        } catch (err) {
            logOutput(functTitle, "getPeopleByPeopleModel API Error = " + err.Message, "ERROR", false, null);
        }

        if (!r.getSuccess()) {
            logDebug("WARNING: error searching for people : " + r.getErrorMessage());
            return retVal;
        }

        peopResult = r.getOutput();

        if (peopResult.length > 0) {
            logDebug("Searched for a REF Contact, " + peopResult.length + " matches found! returning the first match : " + peopResult[0].getContactSeqNumber());
            return peopResult[0].getContactSeqNumber();
        }
    }

    if (peop.getEmail()) {

        try {
            qryPeople = aa.people.createPeopleModel().getOutput().getPeopleModel();
        } catch (err) {
            logOutput(functTitle, "createPeopleModel API Error = " + err.Message, "ERROR", false, null);
        }

        if (qryPeople.getSuccess()) {
            qryPeople = qryPeople.getOutput().getPeopleModel();
        }

        qryPeople.setServiceProviderCode(aa.getServiceProviderCode());

        logDebug("we have an email, checking on that");
        qryPeople.setEmail(peop.getEmail());

        r = aa.people.getPeopleByPeopleModel(qryPeople);

        if (!r.getSuccess()) {
            logDebug("WARNING: error searching for people : " + r.getErrorMessage());
            return;
        }

        peopResult = r.getOutput();

        if (peopResult.length > 0) {
            logDebug("Searched for a REF Contact, " + peopResult.length + " matches found! returning the first match : " + peopResult[0].getContactSeqNumber());
            return peopResult[0].getContactSeqNumber();
        }
    }

    if (peop.getBirthDate() && peop.getLastName() && peop.getFirstName()) {
        qryPeople = aa.people.createPeopleModel().getOutput().getPeopleModel();
        logDebug("we have a name and birthdate, checking on that");
        qryPeople.setBirthDate(peop.getBirthDate());
        qryPeople.setLastName(peop.getLastName());
        qryPeople.setFirstName(peop.getFirstName());
        qryPeople.setMiddleName(peop.getMiddleName());

        r = aa.people.getPeopleByPeopleModel(qryPeople);

        if (!r.getSuccess()) {
            logDebug("WARNING: error searching for people : " + r.getErrorMessage());
            return;
        }

        peopResult = r.getOutput();

        if (peopResult.length > 0) {
            logDebug("Searched for a REF Contact, " + peopResult.length + " matches found! returning the first match : " + peopResult[0].getContactSeqNumber());
            return peopResult[0].getContactSeqNumber();
        }
    }

    logDebug("ComparePeople did not find a match");
    return;
}

/**
 * Search for reference addresses by house number and street name
 * @memberof INCLUDES_CRM
 * @param {string} pHseNum Address house number to search for. 
 * @param {*} pStrName Address street name to search for
 * @param {boolean} [enableFuzySearch] Optional parameter to search by first word in street name with a wildcard. Example 5th% will match 5th Avenue.
 */

/**
 * Takes search criteria and if the use fuzzy search flag is enabled, add
 * search wildcards to the relevant search terms.
 *
 * @param {number} streetNum
 * @param {string} preDir
 * @param {string} streetName
 * @param {string} streetType
 * @param {string} postDir
 * @param {string} unit
 * @param {string} cityName
 * @param {string} stateCode
 * @param {string} zipCode
 * @param {boolean} useFuzzySearch
 * @returns {array} reference addresses search results
 */
function getRefAddressUsingModel(streetNum, preDir, streetName, streetType, postDir, unit, cityName, stateCode, zipCode, useFuzzySearch) {
    var functTitle = "getRefAddressUsingModel(): ";

    if (useFuzzySearch) {
        if (!isEmpty(streetName)) {
            streetName = streetName + '%';
        } else {
            logDebug(functTitle + " street name can't be blank.");
            return [];
        }

        if (!isEmpty(cityName)) {
            cityName = cityName + '%';
        } else {
            cityName = "";
        }
        if (!isEmpty(stateCode)) {
            stateCode = stateCode + '%';
        } else {
            stateCode = "";
        }
        if (!isEmpty(zipCode)) {
            zipCode = zipCode + '%';
        } else {
            zipCode = "";
        }
    }

    var refAddressesResult = refAddrModelSearch(parseInt(streetNum), preDir.toString(), streetName.toString(), streetType.toString(), postDir.toString(), unit.toString(), cityName.toString(), stateCode.toString(), zipCode.toString(), '');

    if (!isEmpty(refAddressesResult)) {
        logDebug(functTitle + " found " + refAddressesResult.length + " matching addresses.");
    } else {
        logDebug(functTitle + " No addresses returned for search criteria.");
        return [];
    }

    return refAddressesResult;
}

function runASAForCapId(vCapId) {
    var functTitle = "runASAForCapId(): ";

    //Set Variables
    //Save the existing system variables so that they can be reset after the function
    var pvScriptName = vScriptName;
    var pvEventName = vEventName;
    var pprefix = ((typeof prefix === 'undefined') ? null : prefix);
    var pcapId = capId;
    var pcap = cap;
    var pcapIDString = capIDString;
    var pappTypeResult = appTypeResult;
    var pappTypeString = appTypeString;
    var pappTypeArray = appTypeArray;
    var pcapName = capName;
    var pcapStatus = capStatus;
    var pfileDateObj = fileDateObj;
    var pfileDate = fileDate;
    var pfileDateYYYYMMDD = fileDateYYYYMMDD;
    var pparcelArea = parcelArea;
    var pestValue = estValue;
    var pbalanceDue = balanceDue;
    var phouseCount = houseCount;
    var pfeesInvoicedTotal = feesInvoicedTotal;
    var pcapDetail = capDetail;
    var pAInfo = AInfo;
    var ppartialCap;
    if (typeof (partialCap) !== "undefined") {
        ppartialCap = partialCap;
    } else {
        ppartialCap = null;
    }
    var pparentCapId;
    if (typeof (parentCapId) !== "undefined") {
        pparentCapId = parentCapId;
    } else {
        pparentCapId = null;
    }
    var pCreatedByACA;
    if (typeof (CreatedByACA) !== "undefined") {
        pCreatedByACA = CreatedByACA;
    } else {
        CreatedByACA = 'N';
    }

    //Run simulate the WTUA event for the child record
    logDebug("<br>***************************************");
    logDebug("***Begin ASA Sim");

    vScriptName = "function: runASAForCapId";
    vEventName = "ApplicationSubmitAfter";

    prefix = 'ASA';

    //Clear global variables so that they can be set with the supplied
    capId = null;
    cap = null;
    capIDString = "";
    appTypeResult = null;
    appTypeString = "";
    appTypeArray = [];
    capName = null;
    capStatus = null;
    fileDateObj = null;
    fileDate = null;
    fileDateYYYYMMDD = null;
    parcelArea = 0;
    estValue = 0;
    balanceDue = 0;
    houseCount = 0;
    feesInvoicedTotal = 0;
    capDetail = "";
    AInfo = [];
    partialCap = false;
    parentCapId = null;
    CreatedByACA = 'N';

    //Set capId to the vCapId variable provided
    var holdId = capId;
    capId = vCapId;
    //Update global variables based on child capId
    if (capId !== null) {
        parentCapId = pcapId;
        servProvCode = capId.getServiceProviderCode();
        capIDString = capId.getCustomID();
        cap = aa.cap.getCap(capId).getOutput();
        appTypeResult = cap.getCapType();
        appTypeString = appTypeResult.toString();
        appTypeArray = appTypeString.split("/");
        if (appTypeArray[0].substr(0, 1) != "_") {
            var currentUserGroupObj = aa.userright.getUserRight(appTypeArray[0], currentUserID).getOutput();
            if (currentUserGroupObj)
                currentUserGroup = currentUserGroupObj.getGroupName();
        }
        capName = cap.getSpecialText();
        capStatus = cap.getCapStatus();
        partialCap = !cap.isCompleteCap();
        fileDateObj = cap.getFileDate();
        fileDate = "" + fileDateObj.getMonth() + "/" + fileDateObj.getDayOfMonth() + "/" + fileDateObj.getYear();
        fileDateYYYYMMDD = dateFormatted(fileDateObj.getMonth(), fileDateObj.getDayOfMonth(), fileDateObj.getYear(), "YYYY-MM-DD");
        var valobj = aa.finance.getContractorSuppliedValuation(capId, null).getOutput();
        if (valobj.length) {
            estValue = valobj[0].getEstimatedValue();
            calcValue = valobj[0].getCalculatedValue();
            feeFactor = valobj[0].getbValuatn().getFeeFactorFlag();
        }

        var capDetailObjResult = aa.cap.getCapDetail(capId);
        if (capDetailObjResult.getSuccess()) {
            capDetail = capDetailObjResult.getOutput();
            houseCount = capDetail.getHouseCount();
            feesInvoicedTotal = capDetail.getTotalFee();
            balanceDue = capDetail.getBalance();
        }
        loadAppSpecific(AInfo);
        loadTaskSpecific(AInfo);
        loadParcelAttributes(AInfo);
        loadASITables();

        CreatedByACA = 'N';

        logDebug("<B>EMSE Script Results for " + capIDString + "</B>");
        logDebug("capId = " + capId.getClass());
        logDebug("cap = " + cap.getClass());
        logDebug("currentUserID = " + currentUserID);
        logDebug("currentUserGroup = " + currentUserGroup);
        logDebug("systemUserObj = " + systemUserObj.getClass());
        logDebug("appTypeString = " + appTypeString);
        logDebug("capName = " + capName);
        logDebug("capStatus = " + capStatus);
        logDebug("fileDate = " + fileDate);
        logDebug("fileDateYYYYMMDD = " + fileDateYYYYMMDD);
        logDebug("sysDate = " + sysDate.getClass());
        logDebug("parcelArea = " + parcelArea);
        logDebug("estValue = " + estValue);
        logDebug("calcValue = " + calcValue);
        logDebug("feeFactor = " + feeFactor);

        logDebug("houseCount = " + houseCount);
        logDebug("feesInvoicedTotal = " + feesInvoicedTotal);
        logDebug("balanceDue = " + balanceDue);
    }

    var controlFlagStdChoice = "EMSE_EXECUTE_OPTIONS";
    var doStdChoices = true; // compatibility default
    var doScripts = false;
    var bzr = aa.bizDomain.getBizDomain(controlFlagStdChoice).getOutput().size() > 0;
    if (bzr) {
        var bvr1 = aa.bizDomain.getBizDomainByValue(controlFlagStdChoice, "STD_CHOICE");
        doStdChoices = bvr1.getSuccess() && bvr1.getOutput().getAuditStatus() != "I";
        var bvr2 = aa.bizDomain.getBizDomainByValue(controlFlagStdChoice, "SCRIPT");
        doScripts = bvr2.getSuccess() && bvr2.getOutput().getAuditStatus() != "I";
        var bvr3 = aa.bizDomain.getBizDomainByValue(controlFlagStdChoice, "USE_MASTER_INCLUDES");
        if (bvr3.getSuccess()) {
            if (bvr3.getOutput().getDescription() == "No") {
                useCustomScriptFile = false;
            }
        }
    }

    //Run WTUA scripts for the variables provided    
    try {
        if (doScripts) {
            logDebug("runASAForCapId(): execute doScriptActions().");
            doScriptActions();
        }
        if (doStdChoices) {
            logDebug("runASAForCapId(): execute doStandardChoiceActions().");
            doStandardChoiceActions(vEventName, true, 0);
        }
    } catch (err) {
        logDebug(functTitle + err);
    }

    //Reset global variables to the original records
    vScriptName = pvScriptName;
    vEventName = pvEventName;
    prefix = pprefix;
    capId = pcapId;
    cap = pcap;
    capIDString = pcapIDString;
    appTypeResult = pappTypeResult;
    appTypeString = pappTypeString;
    appTypeArray = pappTypeArray;
    capName = pcapName;
    capStatus = pcapStatus;
    fileDateObj = pfileDateObj;
    fileDate = pfileDate;
    fileDateYYYYMMDD = pfileDateYYYYMMDD;
    parcelArea = pparcelArea;
    estValue = pestValue;
    feesInvoicedTotal = pfeesInvoicedTotal;
    balanceDue = pbalanceDue;
    houseCount = phouseCount;
    feesInvoicedTotal = pfeesInvoicedTotal;
    capDetail = pcapDetail;
    AInfo = pAInfo;
    partialCap = ppartialCap;
    parentCapId = pparentCapId;
    CreatedByACA = pCreatedByACA;

    logDebug("***End ASA Sim");
    logDebug("<br>***************************************");


}

/**
 * Searches the reference addresses by building a model from the address 
 * components or the reference address id and returns back an array of 
 * reference addresses.
 *
 * @param {Number} strNum
 * @param {string} strPreDir
 * @param {string} strName
 * @param {string} strType
 * @param {string} strPostDir
 * @param {string} strUnit
 * @param {string} city
 * @param {string} state
 * @param {string} zip
 * @param {string} country
 * @param {Number} refAddressId
 * @returns {array} reference address array search results
 */
function refAddrModelSearch(strNum, strPreDir, strName, strType, strPostDir, strUnit, city, state, zip, country, refAddressId) {
    var functTitle = "refAddrModelSearch(): ";
    var refAddArray = [];
    var refAddModel;
    try {
        refAddModel = aa.proxyInvoker.newInstance("com.accela.aa.aamain.address.RefAddressModel");
    } catch (err) {
        logDebug(functTitle + "**ERROR: " + err.Message);
    }
    if (refAddModel.getSuccess()) {
        refAddModel = refAddModel.getOutput();
    } else {
        logDebug(functTitle + "Unable to create a reference address model.");
        return;
    }

    //May require APO Attributes for search be based on config. If so the following line would be enabled
    //var attr = aa.proxyInvoker.newInstance("com.accela.aa.aamain.apotemplate.L3APOAttributeModel").getOutput();

    //Search parameters - enable any that apply for specific agency address data. First two are required.
    if (refAddressId != null) {
        if (!isEmpty(refAddressId)) refAddModel.setRefAddressId(refAddressId);
    } else {
        if (isNaN(strNum) || strNum == 0) {
            logDebug(functTitle + "ERROR: street number is required to search.");
            return;
        }
        if (!strName || strName == "") {
            logDebug(functTitle + "ERROR: street name is required to search");
            return;
        }

        refAddModel.setHouseNumberStart(strNum);
        refAddModel.setStreetName(strName);

        //optional parameters
        if (!isEmpty(strPreDir)) refAddModel.setStreetDirection(strPreDir);
        if (!isEmpty(strPostDir)) refAddModel.setStreetSuffixdirection(strPostDir);
        if (!isEmpty(strType)) refAddModel.setStreetSuffix(strType);
        if (!isEmpty(strUnit)) refAddModel.setUnitStart(strUnit);
        if (!isEmpty(city)) refAddModel.setCity(city);
        if (!isEmpty(state)) refAddModel.setState(state);
        if (!isEmpty(zip)) refAddModel.setZip(zip);
    }

    //get Results
    try {
        refAddArray = aa.address.getRefAddressByServiceProviderRefAddressModel(refAddModel).getOutput();
    } catch (err) {
        logDebug("refAddressSearch(): Search failed.");
        logDebug("refAddressSearch().Error: " + err.Message);
    }

    if (refAddArray != null) {
        for (var i = 0; i < refAddArray.length; i++) {
            logDebug(functTitle +
                '(RefId: ' + refAddArray[i].refAddressId + ' - UID: ' + refAddArray[i].UID + ') ' +
                refAddArray[i].houseNumberStart + ' ' +
                refAddArray[i].streetDirection + ' ' +
                refAddArray[i].streetName + ' ' +
                refAddArray[i].streetSuffix + ' ' +
                refAddArray[i].unitStart + ', ' +
                refAddArray[i].city + ', ' +
                refAddArray[i].state + ' ' +
                refAddArray[i].zip);
        }
    } else {
        return [];
    }

    return refAddArray;
}

/**
 * Creates an activity on the cap Id object with the passed in parameters. 
 * Returns boolean false if there is a problem or true if successful.
 *
 * @param {string} aType
 * @param {string} aPriority
 * @param {string} aStatus
 * @param {Date} dueDate
 * @param {string} aName
 * @param {string} aDescription
 * @param {string} currentUserID
 * @param {object} capIdObj
 * 
 * @returns boolean
 */
function createActivity(aType, aPriority, aStatus, dueDate, aName, aDescription, currentUserID, capIdObj) {
    var functTitle = "createActivity(): ";
    var currentDate = new Date();

    if (!aType || aType == null || aType == "") {
        logDebug(functTitle + "Activity Type is a required parameter.");
        return false;
    }

    if (!aName || aName == null || aName == "") {
        logDebug(functTitle + "Activity Name is a required parameter.");
        return false;
    }

    if (!(
        (capIdObj) &&
        (typeof capIdObj != "undefined") &&
        (capIdObj.class) &&
        (capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel"))) {
        logDebug(functTitle + "Record is the wrong object class. Exiting.");
        return false;
    }

    if (!dueDate || dueDate == null) {
        logDebug(functTitle + "The activity due date can't be null or undefined.");
        return false;
    }

    var act = aa.activity.getNewActivityModel().getOutput();

    act.setServiceProviderCode(aa.getServiceProviderCode());
    act.setCapID(capIdObj);
    act.setInternalOnly('Y');
    act.setAuditDate(currentDate);
    act.setActDueDate(dueDate);
    act.setActDate(currentDate);
    act.setStatusDate(currentDate);
    act.setActStatus(aStatus + "");
    act.setStatus(aStatus + "");
    act.setActivityDescription(aDescription + "");
    act.setAuditStatus('A');
    act.setAuditID(currentUserID);
    act.setPriority(aPriority + "");

    act.setActivityType(aType + "");
    act.setActivityName(aName + "");

    var res;

    try {
        res = aa.activity.createActivity(act);
    } catch (err) {
        logDebug(functTitle + "API error for aa.activity.createActivity = " + err.Message);
        return false;
    }

    if (!res.getSuccess()) {
        logDebug(functTitle + "Unable to add activity. Message = " + res.getErrorMessage());
        return false;
    }
    logDebug(functTitle + "Successfully added activity " + aType + " to record " + capIdObj);

    return true;
}

/**
 * Takes a reference address object and retrieves the address districts 
 * attached to the reference address.
 *
 * @param {object} address
 * @returns [] 
 */
function getAddressDistrictsFromRef(address) {
    var functTitle = "getAddressDistrictsFromRef(): ";
    var retVal = [];

    //validate input
    if (!(address.class && address.class == "class com.accela.aa.aamain.address.AddressModel")) {
        logDebug(functTitle + "parameter is the wrong object class. Exiting");
        return retVal;
    }

    //validate required information
    if (!address.refAddressId || address.refAddressId == null) {
        logDebug(functTitle + "Address parameter is missing the reference address Id.");
        return retVal;
    }

    var addressesResult = aa.address.getAssignedAddressDistrictForAdmin(address.refAddressId);
    if (addressesResult.getSuccess()) {
        retVal = addressesResult.getOutput();
    } else {
        logDebug(functTitle + "Unable to retrieve districts from API. Exiting.");
        return retVal;
    }

    return retVal;
}

/**
 * dependence on getAddressDistrictsFromRef
 * Retrieves the addresses attached to the record, the address 
 * districts for each reference address, and districts attached to the record 
 * addresses. The record address districts are compared to the reference 
 * address districts and if the district doesn't exist on the record, it adds
 * the district.
 *
 * @param {object} capIdObj
 * @returns {boolean}
 */
function syncAddressDistrictsFromRef(capIdObj) {
    var functTitle = "syncAddressDistrictsFromRef(): ";
    var retVal = true;

    //validate input
    if (!(capIdObj.class && capIdObj.class == "class com.accela.aa.aamain.cap.CapIDModel")) {
        logDebug(functTitle + "parameter is the wrong object class. Exiting.");
        return false;
    }

    //get address objects from the record
    var capAddresses = getRecordAddresses(capIdObj);
    logDebug(functTitle + "Record to sync: " + capIdObj.customID);

    //update each address with address districts from reference
    for (var a in capAddresses) {
        var capAddressDistricts = [];
        var capAddressDistrictResults = aa.address.getAssignedAddressDistrictForDaily(capIdObj.ID1, capIdObj.ID2, capIdObj.ID3, capAddresses[a].addressId);
        if (capAddressDistrictResults.getSuccess()) {
            capAddressDistricts = capAddressDistrictResults.getOutput();
        }

        var addressDistricts = getAddressDistrictsFromRef(capAddresses[a]);
        var countSyncedDistricts = 0;

        for (var b in addressDistricts) {
            var foundDistrict = false;
            for (var c in capAddressDistricts) {
                if (addressDistricts[b].district == capAddressDistricts[c].district) {
                    foundDistrict = true;
                }
            }

            if (!foundDistrict) {
                countSyncedDistricts++;
                logDebug(functTitle + " district " + addressDistricts[b].district + " being added to address on record " + capIdObj.customID);
                try {
                    var result = aa.address.addAddressDistrictForDaily(capIdObj.ID1, capIdObj.ID2, capIdObj.ID3, capAddresses[a].addressId, addressDistricts[b].district);
                    if (result.getSuccess()) {
                        retVal = true;
                    } else {
                        logDebug(functTitle + "**UNSUCCESSFUL** Unable to add the address district to the record address. Message = " + result.getErrorMessage());
                        retVal = false;
                    }
                } catch (err) {
                    logDebug(functTitle + "Unable to add district to the record address via API. Message = " + err.Message);
                    retVal = false;
                }
            }
        }

        logDebug(functTitle + "Count of districts synced to " + capIdObj.customID + ": " + countSyncedDistricts);
    }

    return retVal;
}