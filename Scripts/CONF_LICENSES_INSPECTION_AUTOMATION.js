{
  "Licenses/Business/Restaurant/Application": {
    "InspectionResultSubmitAfter": [
      {
        "metadata": {
          "description": "To perform a set of action based on inspection result",
          "operators": {}
        },
        "criteria": {
          "inspectionTypePerformed": [
            "Business License Inspection",
            "Pre-Operational",
            "Follow-up Inpsection"
          ],
          "inspectionResult": [
            "Requires Follow Up"
          ]
        },
        "action": {
          "inspectionType": "Follow-Up Inspection",
          "inspectionCopyComment": false,
          "rangeType": "Days",
          "range": "7",
          "sameInspector": true,
        },
        "preScript": "",
        "postScript": ""
      }
    ]
  }
}