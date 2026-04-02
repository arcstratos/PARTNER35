{
    "ServiceRequest/*/*/*": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Schedule an Initial Investigation inspection on SR when Investigation is required",
            "operators": {
              
            }
          },
          "criteria": {
           
            "task": [
              "Intake",
              "Case Intake"
            ],
            "status": [
              "Investigation Required",
              "Proceed to Investigation"
            ]
            
          },
          "preScript": "",
          "action": {
            "inspectionType": "Initial Investigation",
            "rangeType": "Days",
            "range": 2,
            "assignment": "",
            "inspector": "CONEILL",
            "department": "",
            "comments":"Scheduled from WTUA script"
          
          },
          "postScript": ""
        }
      ]
    }
  
  }