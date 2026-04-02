{
    "Licenses/Complaint/Alleged Violation/NA": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Schedule an Investigation on Complaint",
            "operators": {
              
            }
          },
          "criteria": {
           
            "task": [
              "Disciplinary Counsel Review"
            ],
            "status": [
              "Open Investigation"
            ]
            
          },
          "preScript": "",
          "action": {
            "inspectionType": "Complaint Investigation",
            "rangeType": "Days",
            "range": 7,
            "assignment": "",
            "inspector": "",
            "department": "",
            "comments":"Scheduled from WTUA script"
          
          },
          "postScript": ""
        }
      ]
    }
  
  }