{
"ServiceRequest/Drainage and Sewer Issue/Drainage and Sewer/NA": {
       "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Create Work Order",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Investigation"
          ],
          "status": [
            "Create Work Order"
          ]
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
            "createParent": "AMS/Engineering/Water and Sewer/Work Order",
            "removeConditionType": "",
            "removeCondition": "",
            "addComment": "Created from Service Request Issue",
            "newStatus": "In Progress",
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
     "ServiceRequest/Property Maintenance Issue/High Weeds - Grass/NA": {
      "InspectionResultSubmitAfter": [
        {
          "metadata": {
            "description": "Create an enforcement case if Inspection fails as In Violation",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "customFields": {
            },
          "inspectionTypePerformed": [
            "Initial Investigation"
          ],
          "inspectionResult": [
            "In Violation"
          ]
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
                "task": "Investigation",
                "status": "Create Enforcement Case"
              }
            ],
            "invoiceFees": "",
            "createChild": "",
            "createParent": "Enforcement/Incident/Abatement/Weeds",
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
          "postScript": "POST_SERVICEREQUEST_INSPECTION"
        }
      ]
    },
     "ServiceRequest/Business License/Complaint/NA": {
      "InspectionResultSubmitAfter": [
        {
          "metadata": {
            "description": "Create an enforcement case if Inspection fails as In Violation",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "customFields": {
            },
          "inspectionTypePerformed": [
            "Initial Investigation"
          ],
          "inspectionResult": [
            "In Violation"
          ]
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
                "task": "Investigation",
                "status": "Create Enforcement Case"
              }
            ],
            "invoiceFees": "",
            "createChild": "",
            "createParent": "Enforcement/Business License/Case/Case",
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
          "postScript": "POST_SERVICEREQUEST_INSPECTION"
        }
      ]
    }
  }