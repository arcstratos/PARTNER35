{
  "Enforcement/*/*/*": {
     "ApplicationSubmitAfter": [
      {
        "metadata": {
          "description": "Send notification when application is submitted",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "isCreatedByACA": true,
          "isACAEvent": true
        },
        "action": {
          "notificationTemplate": "SS_APP_SUBMITTAL",
          "notificationReport": [],
          "notifyContactTypes": [
            "Complainant",
            "Authorized Agent"
          ],
          "additionalEmailsTo": "",
          "url4ACA": "",
          "createFromParent": false,
          "reportingInfoStandards": ""
        },
        "postScript": ""
      }
    ],
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Send notification when additional information is required",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Abatement and Hearing",
            "Re-inspection",
            "Abatement",
            "Inspection"
          ],
          "status": []
        },
        "action": {
          "notificationTemplate": "SR_GENERAL_UPDATE",
          "notificationReport": [],
          "notifyContactTypes": [
            "Complainant",
            "individual"
          ],
          "additionalEmailsTo": "",
          "url4ACA": "",
          "createFromParent": false
        },
        "postScript": ""
      },
      {
        "metadata": {
          "description": "Send notification when additional information is required",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Issue Citation"
          ],
          "status": [
            "Issued"
          ]
        },
        "action": {
          "notificationTemplate": "SS_ENFORCEMENT_VIOLATION_NOTICE",
          "notificationReport": [],
          "notifyContactTypes": [
            "Responsible Party"
          ],
          "additionalEmailsTo": "",
          "url4ACA": "",
          "createFromParent": false
        },
        "postScript": ""
      }
    ]
  }
}