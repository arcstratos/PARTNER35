{
    "Licenses/Animal/Dog/SPApplication": {
        "ConvertToRealCAPAfter": [
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Individual License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Administrative/Notification/NA": {
        "ApplicationSubmitAfter": [
            {
                "metadata": {
                    "description": "Send Public Hear notices out",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_HEARING SCHEDULED",
                    "notificationReport": [
                        "Public Hearing Notice"
                    ],
                    "reportParamContactType": "Applicant",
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
    },
    "Licenses/*/*/*": {
        "InspectionScheduleAfter": [
            {
                "metadata": {
                    "description": "Send notification when inspection is scheduled",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_INSPECTION_SCHEDULED",
                    "notificationReport": [],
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
    },
    "Licenses/Liquor/*/*": {
        "InspectionScheduleAfter": [
            {
                "metadata": {
                    "description": "Send notification when inspection is scheduled",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_INSPECTION_SCHEDULED",
                    "notificationReport": [],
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
    },
    "Licenses/Liquor/*/Application": {
        "ConvertToRealCAPAfter": [
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Business License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Busines s Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Liquor/License District Council Form/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "City Council Approval"
                    ],
                    "status": [
                        "Approved - Submit Additional Documents and Pay Fees"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Business License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Liquor/Off License/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "Final City Council Hearing"
                    ],
                    "status": [
                        "Approved"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Business License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Body Art Studio/Application/NA": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance",
                        "Application Status"
                    ],
                    "status": [
                        "Issued",
                        "License Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Individual License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Body Artist/Application/NA": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance",
                        "Application Status"
                    ],
                    "status": [
                        "Issued",
                        "License Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": [
                        "Individual License Form"
                    ],
                    "reportParamContactType": "Applicant",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent",
                        "Applicant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Business/Restaurant/Application": {
        "InspectionResultSubmitAfter": [
            {
                "metadata": {
                    "description": "Send notification when inspection is resulted",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_INSPECTION_RESULTED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Applicant",
                        "Business Entity",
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
    },
    "Licenses/Business/Restaurant/Renewal": {
        "ApplicationSubmitAfter": [
            {
                "metadata": {
                    "description": "Send notification when inspection is resulted",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_RENEWAL_SUBMITTED",
                    "notificationReport": "",
                    "notifyContactTypes": [],
                    "additionalEmailsTo": "mhopkins@accela.com",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/General/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Electrical/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Mechanical/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Plumbing/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/General/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for license status changes",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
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
    },
    "Licenses/Contractor/Electrical/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for license status changes",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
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
    },
    "Licenses/Contractor/Mechanical/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for license status changes",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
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
    },
    "Licenses/Contractor/Plumbing/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for license status changes",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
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
    },
    "Licenses/Contractor/General/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Electrical/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Mechanical/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Contractor/Plumbing/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Business Entity",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Business License Form",
                    "notifyContactTypes": [
                        "Business Entify",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Master/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Journey/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Apprentice/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "Registration"
                    ],
                    "status": [
                        "Registered"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_REGISTRATION_COMPLETE",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Master/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Journey/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Issuance"
                    ],
                    "status": [
                        "Issued"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Apprentice/Application": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is issued, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "Registration"
                    ],
                    "status": [
                        "Registered"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_REGISTRATION_COMPLETE",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Master/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Plumber/Journey/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Plumber/Apprentice/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Electrician/Master/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Electrician/Journey/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Electrician/Apprentice/License": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification for any license status change",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Status"
                    ],
                    "status": []
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_STATUS",
                    "notificationReport": "",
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
    },
    "Licenses/Plumber/Master/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Journey/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Plumber/Apprentice/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "Registration Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_REGISTRATION_COMPLETE",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Master/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Journey/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "License Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                    "notificationReport": "Individual License Form",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
    },
    "Licenses/Electrician/Apprentice/Renewal": {
        "WorkflowTaskUpdateAfter": [
            {
                "metadata": {
                    "description": "Send notification when additional info is required",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Additional Info Required"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is denied ",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Denied"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_DENIED",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when application is withdrawn",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [],
                    "status": [
                        "Withdrawn"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_APP_WITHDRAWAL",
                    "notificationReport": "",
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
            },
            {
                "metadata": {
                    "description": "Send notification when license is renewed, with license form attached",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": [
                        "Registration Renewal"
                    ],
                    "status": [
                        "Renewed"
                    ]
                },
                "action": {
                    "notificationTemplate": "SS_REGISTRATION_COMPLETE",
                    "notifyContactTypes": [
                        "Applicant",
                        "Authorized Agent"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": true,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
                }
            ]
        },
                "Licenses/Radon/*/*": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Individual License Form"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Behavioral Sciences/*/*": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Individual License Form"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/EMS/*/*": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Individual License Form"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Permit/Special Event/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Individual License Form"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake"],
                                "status": [
                                    "Pending Application Review"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Higher Education/Institution/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review",
                                         "Consultants"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["OSHE Secretary Decision"],
                                "status": [
                                    "License Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review"],
                                "status": [
                                    "Submitted"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review",
                                         "30 Day Comment Period"],
                                "status": [
                                    "Accepted",
                                    "Approved",
                                    "Site Visit Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Behavioral Sciences/Addiction Counselor/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review",
                                         "Consultants"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["OSHE Secretary Decision"],
                                "status": [
                                    "License Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review"],
                                "status": [
                                    "Submitted"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Petition Review",
                                         "30 Day Comment Period"],
                                "status": [
                                    "Accepted",
                                    "Approved",
                                    "Site Visit Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Pharmacy/Pharmacist by Exam/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
    "Licenses/Complaint/Alleged Violation/NA": {
        "InspectionScheduleAfter": [
            {
                "metadata": {
                    "description": "Send notification when investigation is scheduled",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {},
                "action": {
                    "notificationTemplate": "SS_INVESTIGATION_SCHEDULED",
                    "notificationReport": [],
                    "notifyContactTypes": [
                        "Complainant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
},
                "Licenses/Complaint/Alleged Violation/NA": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake",
                                         "Disciplinary Counsel Review",
                                         "Investigation"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_COMPLAINT_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Complainant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake",
                                         "Disciplinary Counsel Review"],
                                "status": [
                                    "Accepted",
                                    "Open Investigation"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_COMPLAINT_STATUS",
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
                },
    "Licenses/Complaint/General/NA": {
        "InspectionScheduleAfter": [
            {
                "metadata": {
                    "description": "Send notification when investigation is scheduled",
                    "operators": {}
                },
                "preScript": "",
                "criteria": {
                    "task": ["Complaint Intake",
                              "Investigation"],
                  "status": ["Investigation Scheduled"
                                ]
                            },
                "action": {
                    "notificationTemplate": "SS_INVESTIGATION_SCHEDULED",
                    "notificationReport": [],
                    "notifyContactTypes": [
                        "Complainant"
                    ],
                    "additionalEmailsTo": "",
                    "url4ACA": "",
                    "createFromParent": false,
                    "reportingInfoStandards": ""
                },
                "postScript": ""
            }
        ]
},
                "Licenses/Complaint/General/NA": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake",
                                         "Disciplinary Counsel Review",
                                         "Investigation"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
                                "notifyContactTypes": [
                                    "Applicant",
                                    "Complainant"
                                ],
                                "additionalEmailsTo": "",
                                "url4ACA": "",
                                "createFromParent": false,
                                "reportingInfoStandards": ""
                            },
                            "postScript": ""
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_COMPLAINT_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Complainant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Complaint Intake",
                                         "Investigation",
                                         "Resolution Process",
                                         "Closure"],
                                "status": [
                                    "Accepted",
                                    "Submitted for Resolution",
                                    "Resolution Complete",
                                    "Further Resolution Needed",
                                    "Closed",
                                    "Return for Further Investigation",
                                    "Rejected",
                                    "No Resolution Needed"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_COMPLAINT_STATUS",
                                "notifyContactTypes": [
                                    "Applicant",
                                    "Complainant"
                                ],
                                "additionalEmailsTo": "",
                                "url4ACA": "",
                                "createFromParent": false,
                                "reportingInfoStandards": ""
                            },
                            "postScript": ""
                        }
                    ]
                },
                "Licenses/Securities/Loan Broker/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Status"],
                                "status": [
                                    "License Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["License Form"],
                                "reportParamContactType": "Applicant",
                                "notifyContactTypes": [
                                    "Applicant",
                                    "Authorized Agent"
                                ],
                                "additionalEmailsTo": "",
                                "url4ACA": "",
                                "createFromParent": true,
                                "reportingInfoStandards": ""
                            },
                            "postScript": ""
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Behavioral Sciences/LPC/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["License Issuance"],
                                "status": [
                                    "Temporary Permit Issued",
                                    "Provisional License Issued",
                                    "Full License Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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
                },
                "Licenses/Tobacco/Wholesale/Application": {
                    "WorkflowTaskUpdateAfter": [
                        {
                            "metadata": {
                                "description": "Send notification when additional info is required",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Director Review"],
                                "status": [
                                    "Additional Info Required"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_ADDITIONAL_INFO_REQD",
                                "notificationReport": "",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when license is issued",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Permit Issuance"],
                                "status": [
                                    "Issued",
                                    "Provisional License Issued",
                                    "Full License Issued"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_LICENSE_ISSUED_REPORT",
                                "notificationReport": ["Standard License"],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application is submitted",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake"],
                                "status": []
                            },
                            "action": {
                                "notificationTemplate": "SS_APP_SUBMITTAL",
                                "notificationReport": [],
                                "reportParamContactType": "Applicant",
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
                        },
                        {
                            "metadata": {
                                "description": "Send notification when application status changes",
                                "operators": {}
                            },
                            "preScript": "",
                            "criteria": {
                                "task": ["Application Intake",
                                         "Licensing Review"],
                                "status": [
                                    "Accepted",
                                    "Approved"
                                ]
                            },
                            "action": {
                                "notificationTemplate": "SS_APPLICATION_STATUS",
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