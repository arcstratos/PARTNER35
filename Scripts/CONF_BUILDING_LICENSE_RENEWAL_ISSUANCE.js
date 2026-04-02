{
  "Building/Elevator/TN/Renewal": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Renews an Elevator Permit",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Permit Renewal"
          ],
          "status": [
            "Renewed"
          ]
        },
        "preScript": "",
        "action": {
          "issuedRecordStatus": "Issued",
          "issuedExpirationStatus": "Active",
          "expirationType": "Days",
          "originationDate": "Expiration Date",
          "expirationPeriod": 365,
          "customExpirationFunction": "",
          "copyComponents": [
            "Custom Fields"
          ]
        },
        "postScript": ""
      }
    ]
  }
}