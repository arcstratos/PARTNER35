/**
 * PlanReviewEngine 0.1
 * Accela, Inc
 * fishac@accela.com 06.03.2020
 * Description: Executes generic tasks for Plan Review
 * Notes:
 * -Plan Review Engine designed to work with CivicApps Workflow (BLDG_GEN4)
 */

/**
 * Settings. Can be declared in script or loaded externally
 */
//#region Settings
 var PlanReviewSettings = {
        KeyTasks: {
            wfPlansDistribution: "Plans Distribution",
            wfPlansCoordination: "Plans Coordination",
            wfAdditionalInfo: "Additional Information Needed"
        },
        KeyStatuses: {
            approved: ["Approved"],
            partialApprove: ["Approved w/Comments"],
            revisionsRequired: ["Revisions Required", "Additional Info Required"],
            routedForReview: ["Routed for Review"]
        },
        reviewStations: [
            "Transportation", "Building Review", "Fire Review", "Health Review", "Public Works Review", "Utilities Review",
            "Land"
        ],
        reviewStationSubProcess: false,
        paralellReviewCycles: false
}
//#endregion

//#region Workflow Logic
    //If paralellReviewCycles is false and current task is a review station
        //If all review stations are completed and all are approved then go to Plans Coordination
        //Else if all review stations are completed and there is at least 1 revision needed then go to Additional Info task
        //Else if 
    //Else if paralellReviewCycles is true and current task is review station
        //if status is revision required then activate Additional Info task
//#endregion

//#region Document Upload Logic
    //If paralellReviewCycles is false and all required documents are submited then:
        //Close Additional Info task
        //Activate all review stations that had a "Revision Required" status and "Additional Info Submitted"
    //Else if paralellReviewCycles is true and any required document has just been uploaded then:
        //activate the respective review station (How??) and status the task as "Additional Info Submitted"
//#endregion