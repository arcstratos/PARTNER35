/**
 * CONF_CTRCA_DEFAULT_WORKFLOW.js
 *
 */
var rules = {
  "Licenses/*/*/Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_APPLICATION",
          "Task": "Application Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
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
    }
  ],
  "Licenses/*/*/Specialty Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_APPLICATION",
          "Task": "Application Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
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
    }
  ],
  "Licenses/*/Reinstatement Reclassification/*": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_HEALTH_REINSTATEMENT",
          "Task": "Reinstatement Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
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
    }
  ],
  "Licenses/Nursing/Relicensure/NA": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_RELICENSURE",
          "Task": "Relicensure Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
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
  "Licenses/*/*/Renewal": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "LIC_NURSING_RENEW",
          "Task": "Renewal Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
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
    }
  ],
  "Licenses/*/*/Relicensure": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Relicensure Intake",
          "Set_Status": "Accepted",
          "Disposition": "CLOSE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "",
          "Task": "Relicensure Review",
          "Set_Status": "Ready for Application Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "",
          "Task": "Examination Status",
          "Set_Status": "Exam Determination",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        },
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Fingerprints",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],

  "Licenses/Real Estate/Non Prin Associate Broker/Relicensure": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Non Prin Associate Broker/Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Prin Associate Broker/Relicensure": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Prin Associate Broker/Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Salesperson/Relicensure": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Salesperson/Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Broker Individual/Relicensure": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
  "Licenses/Real Estate/Broker Individual/Application": [
    {
      "Propogation_Rules_Current_Record": [
        {
          "WF_Process": "",
          "Task": "Background Review",
          "Set_Status": "Pending Review",
          "Disposition": "UPDATE",
          "Activate_Task": false,
          "Assign_Task": false,
          "Set_Comment_Static": "Default status set via script rules."
        }
      ]
    }
  ],
}
