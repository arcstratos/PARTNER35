{
  "ServiceRequest/*/*/*": {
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
    ]
  }
}