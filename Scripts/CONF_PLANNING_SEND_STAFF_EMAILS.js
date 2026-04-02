{
  "Planning/Rezoning/NA/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "To Send Emails to staff and contain certain criteria",
          "operators": {
            
          }
        },
        "criteria": {
          "task": [
            "Plans Distribution"
          ],
          "status": [
            "Routed for Review"
          ]
        },
        "preScript": "",
        "action": {
          "notificationTemplate": "MESSAGE_NOTICE_REVIEWER",
          "notificationReport": "",
          "staff": "Workflow Assigned",
          "fromEmail": "noreply@accela.com"
        },
        "postScript": ""
      },
      {
        "metadata": {
          "description": "To Send Emails to staff and contain certain criteria",
          "operators": {
            
          }
        },
        "criteria": {
          "task": [
            "Initial Review"
          ],
          "status": [
            "Approved"
          ]
        },
        "preScript": "",
        "action": {
          "notificationTemplate": "PAYMENT_DUE",
          "notificationReport": "",
          "staff": "ADMIN",
          "fromEmail": "noreply@accela.com"
        },
        "postScript": ""
      }
    ]
  },
  "Planning/Administrative/Notification/NA": {
    "ApplicationSubmitAfter": [
      {
        "metadata": {
          "description": "Send notification to notify of public hearing",
          "operators": {}
        },
        "preScript": "",
        "criteria": {},
        "action": {
          "notificationTemplate": "SS_HEARING SCHEDULED",
          "notificationReport": "Public Hearing Notice",
          "notifyContactTypes": [
            "Applicant",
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