/**
 * CONF_WTUA_DEFAULT_WORKFLOW.js
 */

var rules =     {
  "Licenses/*/*/*": [
    {
      "Task": ["Application Intake"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_APPLICATION",
          "Task": "Application Review",
          "Set_Status": "Ready for Application Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "LIC_NURSING_APPLICATION",
          "Task": "Examination Status",
          "Set_Status": "Exam Determination",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "LIC_NURSING_APPLICATION",
          "Task": "Background Review",
          "Set_Status": "Pending Fingerprints",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Renewal Intake"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_RENEW",
          "Task": "Renewal Review",
          "Set_Status": "Ready for Renewal Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Relicensure Intake"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_RELICENSURE",
          "Task": "Background Review",
          "Set_Status": "Pending Fingerprints",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "LIC_NURSING_RELICENSURE",
          "Task": "Examination Status",
          "Set_Status": "Exam Determination",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "LIC_NURSING_RELICENSURE",
          "Task": "Relicensure Review",
          "Set_Status": "Ready for Relicensure Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
   "Licenses/Health/*/*": [
    {
      "Task": ["Reinstatement Intake"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Background Review",
          "Set_Status": "Pending Fingerprints",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Reinstatement Review",
          "Set_Status": "Ready for Reinstatement Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Reinstatement Review"],
      "Status": ["Reinstatement Review Complete"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Ready for BPL Hearing"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "BPL Hearing",
          "Set_Status": "Schedule Hearing",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Ready for Management Review"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Document Review",
          "Set_Status": "Initial Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Reinstatement Granted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Monitoring Reporting",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Reinstatement Denied"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Monitoring Reporting",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Reclassification Granted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Monitoring Reporting",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Reclassification Denied"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Monitoring Reporting",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["BPL Hearing"],
      "Status": ["BPL Hearing Complete"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Board Review"],
      "Status": ["Decision Rendered"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Review"],
      "Status": ["Management Review Complete"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
   ],
  "Enforcement/Enforcement/*/*": [
    {
      "Task": ["Case Intake"],
      "Status": ["Issue Citation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Citation",
          "Set_Status": "Pending Payment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Case Intake"],
      "Status": ["Assign to Regulation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Regulation Intake",
          "Set_Status": "Pending Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Case Intake"],
      "Status": ["Assign to Drug Monitoring"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Investigation",
          "Set_Status": "Pending Drug Monitoring Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Case Intake"],
      "Status": ["Assign to Investigation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Investigation",
          "Set_Status": "Pending Investigation Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Investigation"],
      "Status": ["Recommend Expert Review"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Recommendation Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Investigation"],
      "Status": ["Recommend Formal Complaint"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Recommendation Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Investigation"],
      "Status": ["Recommend No Action"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Recommendation Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Investigation"],
      "Status": ["Recommend Attorney General Review"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Recommendation Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
        "Task": ["Investigation"],
        "Status": ["Recommend Citation"],
        "Propogation_Rules_Current_Record": [
          {
            "WF_Process": "ENF_ENFORCEMENT",
            "Task": "Recommendation Review",
            "Set_Status": "Pending Review",
            "Disposition": "UPDATE",
            "Activate_Task": false,
            "Assign_Task": false,
            "Set_Comment_Static": "Default status set via script rules."
          }
        ]
    },
  {
      "Task": ["Investigation"],
      "Status": ["Citation Issued"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Citation",
          "Set_Status": "Pending Payment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Recommendation Review"],
      "Status": ["Formal Complaint"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Regulation Intake",
          "Set_Status": "Pending Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Regulation Intake"],
      "Status": ["Assign"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Initial Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Initial Drafting"],
      "Status": ["Draft Complete"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Document Review",
          "Set_Status": "Initial Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Citation"],
      "Status": ["Ready for Issuance"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Issuance",
          "Set_Status": "Ready for Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Review"],
      "Status": ["Ready for Issuance"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Issuance",
          "Set_Status": "Ready for Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Review"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Recommendation Review"],
      "Status": ["Assign to Drug Monitoring"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Investigation",
          "Set_Status": "Pending Drug Monitoring Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Recommendation Review"],
      "Status": ["Assign to Investigation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Investigation",
          "Set_Status": "Pending Investigation Assignment",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Response Drafting"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["BPL Hearing"],
      "Status": ["Settle"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["BPL Hearing"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["BPL Hearing"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "BPL Hearing",
          "Set_Status": "Schedule Hearing",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["Compliance Conference"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["Order to Compel"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["Settle"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["No Response"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Issuance"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Response Drafting"],
      "Status": ["BPL Hearing"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "BPL Hearing",
          "Set_Status": "Schedule Hearing",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Board Review"],
      "Status": ["Decision Rendered"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Board Review"],
      "Status": ["Issued to Licensee"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Reporting Monitoring",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Board Review"],
      "Status": ["Return to Response Drafting"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Ready for Board"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Compliance Drafting"],
      "Status": ["Issued to Licensee"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_ENFORCEMENT",
          "Task": "Reporting Monitoring",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }],
  "Enforcement/Complaint/*/*": [
  {
      "Task": ["Complaint Intake"],
      "Status": ["Recommendation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Recommendation Review",
          "Set_Status": "Review Needed",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Complaint Intake"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Document Verification",
          "Set_Status": "Verify Documentation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Verification"],
      "Status": ["Recommendation"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Recommendation Review",
          "Set_Status": "Review Needed",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Verification"],
      "Status": ["Board Authorization"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Enforcement Authorization",
          "Set_Status": "Board Authorization Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Document Verification"],
      "Status": ["Agency Authorization"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Enforcement Authorization",
          "Set_Status": "Agency Authorization Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
  {
      "Task": ["Recommendation Review"],
      "Status": ["Accepted"],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_COMPLAINT",
          "Task": "Document Verification",
          "Set_Status": "Verify Documentation",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Barbers/*/Application": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Application Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/*/Application": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Application Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/*/Specialty Application": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Application Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Pharmacy/*/Application": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Application Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Application Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_APPLICATION_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  
  "Licenses/Health/Reinstatement Reclassification/NA": [
    {
      "Task": [
        "Reinstatement Intake"
      ],
      "Status": [
        "Accepted"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Background Review",
          "Set_Status": "Pending Fingerprints",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Reinstatement Intake"
      ],
      "Status": [
        "Accepted"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Reinstatement Review",
          "Set_Status": "Ready for Reinstatement Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Initial Drafting"
      ],
      "Status": [
        "Draft Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Document Review",
          "Set_Status": "Initial Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Document Review"
      ],
      "Status": [
        "Ready for Issuance"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Issuance",
          "Set_Status": "Ready for Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "No Response"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "Ready for Board"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "BPL Hearing"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "BPL Hearing",
          "Set_Status": "Schedule Hearing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "Order to Compel"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "Settle"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Issuance"
      ],
      "Status": [
        "Compliance Conference"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Response Drafting",
          "Set_Status": "Pending Draft",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Response Drafting"
      ],
      "Status": [
        "BPL Hearing"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "BPL Hearing",
          "Set_Status": "Schedule Hearing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Response Drafting"
      ],
      "Status": [
        "Ready for Board"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "BPL Hearing"
      ],
      "Status": [
        "Settle"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "BPL Hearing"
      ],
      "Status": [
        "Ready for Board"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Board Review"
      ],
      "Status": [
        "Return to Response Drafting"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Response Drafting",
          "Set_Status": "Redraft",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Board Review"
      ],
      "Status": [
        "Issued to Licensee"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Reporting Monitoring",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Board Review"
      ],
      "Status": [
        "Decision Rendered"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Compliance Drafting"
      ],
      "Status": [
        "Ready for Board"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Compliance Drafting"
      ],
      "Status": [
        "Issued to Licensee"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT2",
          "Task": "Reporting Monitoring",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Occupational/Reinstatement/NA": [
    {
      "Task": [
        "Reinstatement Review"
      ],
      "Status": [
        "Reinstatement Review Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_OCC_REINSTATEMENT",
          "Task": "Board Review",
          "Set_Status": "Board Preparation",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Board Review"
      ],
      "Status": [
        "Decision Rendered"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_OCC_REINSTATEMENT",
          "Task": "Compliance Drafting",
          "Set_Status": "Pending Drafting",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Compliance Drafting"
      ],
      "Status": [
        "Issued to Licensee"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_OCC_REINSTATEMENT",
          "Task": "Monitoring Reporting",
          "Set_Status": "Awaiting Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Barbers/Barber College/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Barbers/Barbershop/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/Cosmetology Est Ltd/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/Cosmetology Est/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/Cosmetology School Branch/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Cosmetology/Cosmetology School/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Pharmacy/Manufacturer/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Pharmacy/Pharmacy/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Pharmacy/Wholesale Distributor/Relicensure": [
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Recommend Denial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Needs Further Review"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Ready for Licensing Review",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Inspection Status"
      ],
      "Status": [
        "Relocation Inspection Complete"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Relicensure Rereview",
          "Set_Status": "Awaiting Issuance",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    },
    {
      "Task": [
        "Relicensure Rereview"
      ],
      "Status": [
        "Return to Inspection"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_RELICENSURE_BUSINESS_INSPECTION",
          "Task": "Inspection Status",
          "Set_Status": "Returned from Licensing",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Enforcement/Adverse Action/NA/NA": [
    {
      "Task": [
        "AAR Preparation"
      ],
      "Status": [
        "Initial"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Initial Reporting",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    },
    {
      "Task": [
        "Additional Reporting"
      ],
      "Status": [
        "Correction"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Additional Response",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    },
    {
      "Task": [
        "Additional Reporting"
      ],
      "Status": [
        "Revision to Action"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Additional Response",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    },
    {
      "Task": [
        "Additional Reporting"
      ],
      "Status": [
        "Correction to Revision to Action"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Additional Response",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    },
    {
      "Task": [
        "Additional Reporting"
      ],
      "Status": [
        "Void"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Additional Response",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    },
    {
      "Task": [
        "Additional Reporting"
      ],
      "Status": [
        "Appeal"
      ],
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "ENF_AAR",
          "Task": "Additional Response",
          "Set_Status": "Ready to Report",
          "Disposition": "UPDATE",
          "Activate_Task": true,
          "Assign_Task": false,
          "Set_Comment_Static": ""
        }
      ]
    }
  ],
  "Enforcement/CE Audit/NA/NA": [{
    "Task": [
      "First Notification"
    ],
    "Status": [
      "Send Second Notification"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Second Notification",
      "Set_Status": "Second Notification Sent",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": false,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "First Notification"
    ],
    "Status": [
      "Response Received"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Audit Review",
      "Set_Status": "Ready for Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Second Notification"
    ],
    "Status": [
      "Response Received"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Audit Review",
      "Set_Status": "Ready for Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Second Notification"
    ],
    "Status": [
      "No Response"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Initial Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Audit Review"
    ],
    "Status": [
      "No Response"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Initial Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Audit Review"
    ],
    "Status": [
      "Formal Complaint"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Initial Drafting",
      "Set_Status": "Pending Drafting",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Initial Drafting"
    ],
    "Status": [
      "Return to Audit Review"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Process": "ENF_CE_AUDIT",
      "Task": "Audit Review",
      "Set_Status": "Ready for Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Initial Drafting"
    ],
    "Status": [
      "Draft Complete"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Document Review",
      "Set_Status": "Initial Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Document Review"
    ],
    "Status": [
      "Ready for Issuance"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Issuance",
      "Set_Status": "Ready for Issuance",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "BPL Hearing"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "BPL Hearing",
      "Set_Status": "Schedule Hearing",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Response Drafting"
    ],
    "Status": [
      "BPL Hearing"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "BPL Hearing",
      "Set_Status": "Schedule Hearing",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "Compliance Conference"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Response Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "Dismiss"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Response Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "Order to Compel"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Response Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "Settle"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Response Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "No Response"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Issuance"
    ],
    "Status": [
      "Ready for Board"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "BPL Hearing"
    ],
    "Status": [
      "Ready for Board"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "BPL Hearing"
    ],
    "Status": [
      "Settle"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Board Review"
    ],
    "Status": [
      "Return to Response Drafting"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Response Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Response Drafting"
    ],
    "Status": [
      "Ready for Board"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Board Review"
    ],
    "Status": [
      "Decision Rendered"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Compliance Drafting",
      "Set_Status": "Pending Draft",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Response Drafting"
    ],
    "Status": [
      "Ready for Board"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Compliance Drafting"
    ],
    "Status": [
      "Ready for Board"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Board Review",
      "Set_Status": "Board Preparation",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Compliance Drafting"
    ],
    "Status": [
      "Issued to Licensee"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Report Monitoring",
      "Set_Status": "Awaiting Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  },
  {
    "Task": [
      "Board Review"
    ],
    "Status": [
      "Issued to Licensee"
    ],
    "Propogation_Rules_Current_Record": [{
      "WF_Task": "ENF_CE_AUDIT",
      "Task": "Report Monitoring",
      "Set_Status": "Awaiting Review",
      "Disposition": "UPDATE",
      "Activate_Task": true,
      "Assign_Task": true,
      "Set_Comment_Static": ""
    }]
  }
  ]
  }
  