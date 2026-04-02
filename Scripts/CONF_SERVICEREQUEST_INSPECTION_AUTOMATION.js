{
  "ServiceRequest/Property Maintenance Issue/High Weeds - Grass/NA": {
    "InspectionResultSubmitAfter": [
      {
        "metadata": {
          "description": "To perform a set of action based on inspection result",
          "operators": {
            "caseFailureStatus":""
          }
        },
        "criteria": {
          "inspectionTypePerformed": [
            "Initial Investigation"
          ],
          "inspectionResult": [
            "In Violation"
          ]
        },
        "action": {
          "newAppStatus": "In Violation",
          "caseFailureStatus": [
            "In Violation"
          ],
          "inspectionType": "Follow-Up Investigation",
          "inspectionCopyComment": false,
          "rangeType": "Days",
          "range": "14",
          "sameInspector": true,
          "taskName": "Investigation",
          "taskStatus": "Create Enforcement Case"
        },
        "preScript": "",
        "postScript": ""
      }
    ]
  },
  "ServiceRequest/Business License/Complaint/NA": {
    "InspectionResultSubmitAfter": [
      {
        "metadata": {
          "description": "To perform a set of action based on inspection result",
          "operators": {
            "caseFailureStatus":""
          }
        },
        "criteria": {
          "inspectionTypePerformed": [
            "Initial Investigation"
          ],
          "inspectionResult": [
            "In Violation"
          ]
        },
        "action": {
          "newAppStatus": "In Violation",
          "caseFailureStatus": [
            "In Violation"
          ],
          "inspectionType": "Follow-Up Investigation",
          "inspectionCopyComment": false,
          "rangeType": "Days",
          "range": "14",
          "sameInspector": true,
          "taskName": "Investigation",
          "taskStatus": "Create Enforcement Case"
        },
        "preScript": "",
        "postScript": ""
      }
    ]
  }
}