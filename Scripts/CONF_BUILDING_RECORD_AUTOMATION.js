{
     "Building/Residential/New/NA": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Put lock on record type",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "customFields": {
            },
            "task": [
              "Inspection"
            ],
            "status": [
              "Failed"
            ],
            "workFlow": {},
            "isCreatedByACA": false,
            "isACAEvent": false,
            "recordStatus": [],
            "balanceAllowed": true
          },
          "action": {
            "updateOpenDate": false,
            "saveCreationDate": false,
            "activateTask": [],
            "daysOut": "",
            "useCalendarDays": false,
            "deactivateTask": [],
            "deleteTask": [],
            "updateTask": [
              {
                "task": "",
                "status": ""
              }
            ],
            "invoiceFees": "",
            "createChild": "",
            "createParent": "",
            "addCondition": "Stop Work Order",
            "addConditionSeverity": "Notice",
            "addConditionType": "Stop Work Order",
            "removeConditionType": "",
            "removeCondition": "",
            "addComment": "",
            "newStatus": "",
            "assignToUserID": "",
            "assessFees": [
              {
                "feeSchedule": "",
                "feeCode": "",
                "feeQuantity": "",
                "feeInvoice": "",
                "feePeriod": ""
              }
            ],
            "updateExpDate": {
              "expirationType": "",
              "expirationPeriod": "",
              "destination": "",
              "asiName": "",
              "customExpirationFunction": ""
            },
            "primaryContactType": ""
          },
          "postScript": ""
        }
      ]
    },
    "Building/Residential/Alteration/NA": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Revisions Required",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
              "task": [
                "Plans Coordination"
              ],
              "status": [
                "Revisions Required"
          ]
          },
          "action": {
              "updateTask": [
              {
                "task": "Plans Distribution",
                "status": "Revisions Required"
              }
            ]
          },
          "postScript": ""
        },
        {
          "metadata": {
            "description": "Assess permit fees",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "customFields": {
            },
            "task": [
              "Permit Review"
            ],
            "status": [
              "Approved"
            ],
            "workFlow": {},
            "isCreatedByACA": false,
            "isACAEvent": false,
            "recordStatus": [],
            "balanceAllowed": true
          },
          "action": {
            "updateOpenDate": false,
            "saveCreationDate": false,
            "activateTask": [],
            "daysOut": "",
            "useCalendarDays": false,
            "deactivateTask": [],
            "deleteTask": [],
            "updateTask": [
              {
                "task": "",
                "status": ""
              }
            ],
            "invoiceFees": "",
            "createChild": "",
            "createParent": "",
            "addCondition": "",
            "addConditionSeverity": "",
            "addConditionType": "",
            "removeConditionType": "",
            "removeCondition": "",
            "addComment": "",
            "newStatus": "",
            "assignToUserID": "",
            "assessFees": [
              {
                "feeSchedule": "BLDG_GENERAL",
                "feeCode": "BLDGGEN02",
                "feeQuantity": 1,
                "feeInvoice": "Y",
                "feePeriod": "FINAL"
              }
            ],
            "updateExpDate": {
              "expirationType": "",
              "expirationPeriod": "",
              "destination": "",
              "asiName": "",
              "customExpirationFunction": ""
            },
            "primaryContactType": ""
          },
          "postScript": ""
        }
      ]
    },
    "Building/Water Heater/NA/NA": {
      "ConvertToRealCAPAfter": [
        {
          "metadata": {
            "description": "Issue Permit",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "customFields": {
            "Safety Plan": "Yes"
            }
          },
          "action": {
              "updateTask": [
              {
                "task": "Application Intake",
                "status": "Plan Review not Required"
              }
            ]
          },
          "postScript": ""
        }
      ]
    },
    "Building/Commercial/Alteration/NA": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Issue Permit",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
              "task": [
                "Fire Review"
              ],
              "status": [
                "Approved"
          ]
          },
          "action": {
              "updateTask": [
              {
                "task": "Permit Issuance",
                "status": "Issued"
              }
            ]
          },
          "postScript": ""
        }
      ]
    }
  }