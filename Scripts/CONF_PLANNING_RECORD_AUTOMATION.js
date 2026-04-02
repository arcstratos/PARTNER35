{
  "Planning/Rezoning/NA/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Add condition",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Planning Board Hearing"
          ],
          "status": [
            "Adopted"
          ]
        },
        "action": {
          "addCondition": "Plans - No Changes to Plans",
          "addConditionSeverity": "Notice",
          "addConditionType": "Planning COA"
        },
        "postScript": ""
      }
    ]
  },
  "Planning/Pre-App Consult/NA/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Create parent Master Project record",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Create Master Project"
          ],
          "status": [
            "Complete"
          ]
        },
        "action": {
            "createParent": "Planning/Master Development Plan/Commercial/NA",
        },
        "postScript": ""
      }
    ]
  },
  "Planning/Legal Building Site Plan/NA/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Add condition",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "City Planning Commission"
          ],
          "status": [
            "Plat Conditionally Approved"
          ]
        },
        "action": {
          "addCondition": "Plans - Conform to Approved Plans",
          "addConditionSeverity": "Notice",
          "addConditionType": "Planning COA"
        },
        "postScript": ""
      }
    ]
  },
  "Planning/Amendment/Simple/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "test records",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Amendment Review"
          ],
          "status": [
            "Not Accepted",
            "Accepted"
          ]
        },
        "action": {
          "updateExpDate": {
            "expirationType": "Days",
            "expirationPeriod": "0",
            "destination": "ASI",
            "asiName": "DATES AND PARENT INFO.Amendment Decision Date",
            "customExpirationFunction": ""
          }
        },
        "postScript": ""
      }
    ]
  }
}