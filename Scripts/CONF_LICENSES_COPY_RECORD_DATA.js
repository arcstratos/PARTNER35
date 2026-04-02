{
    "Licenses/*/*/Renewal": {
      "ApplicationSubmitAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/*/License"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ],
      "Pageflow": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal in Pageflow",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/*/License"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [                                                                      
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/*/*/Application": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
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
            "usageType": "copyToParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [],
            "Renewal": false,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": true,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/Amendment/License/*": {
        "ApplicationSubmitAfter": [
            {
              "metadata": {
                "description": "Copy data from License to Amendment",
                "operators": {}
              },
              "preScript": "",
              "criteria": {
                "recordType": "Licenses/*/*/License"
              },
              "action": {
                "usageType": "copyFromParent",
                "CONTACTS": [
                  "ALL"
                ],
                "ASI": [
                  "ALL"
                ],
                "ASIT": [
                  "ALL"
                ],
                "CONDITIONS": [
                  "ALL"
                ],
                "ADDRESS": [],
                "Renewal": false,
                "keepExistingAPO": true,
                "RECORDDETAILS": true,
                "RECORDNAME": true,
                "PARCEL": false,
                "OWNER": false,
                "ADDITIONALINFO": false,
                "EDUCATION": false,
                "CONTEDUCATION": false,
                "EXAM": false,
                "DOCUMENT": false
              },
              "postScript": ""
            }
          ],      
          "Pageflow": [
        {
          "preScript": "",
          "metadata": {
            "description": "Pageflow copy License Amendment Surrender",
            "operators": {}
          },
          "criteria": {
            "recordType": "Licenses/*/*/License"
          },
          "action": {
            "usageType": "copyFromParent",
            "Renewal": false,
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [],
            "ASIT": [],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "LICENSEDPROFESSIONALS": [
                "ALL"
            ],
            "ASSETS": [],
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": false,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/*/Renewal/*": {
      "ApplicationSubmitAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/Permit/*"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ],
      "Pageflow": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal in Pageflow",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/Permit/*"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [                                                                      
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/*/Application/*": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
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
            "usageType": "copyToParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [],
            "Renewal": false,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": true,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
 "Licenses/*/*/SPRenewal": {
      "ApplicationSubmitAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/*/SPLicense"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ],
      "Pageflow": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal in Pageflow",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Licenses/*/*/SPLicense"
          },
          "action": {
            "usageType": "copyFromParent",
            "CONTACTS": [                                                                      
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "Renewal": true,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/*/*/SPApplication": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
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
            "usageType": "copyToParent",
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [
              "ALL"
            ],
            "ASIT": [
              "ALL"
            ],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [],
            "Renewal": false,
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": true,
            "OWNER": false,
            "ADDITIONALINFO": true,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/Amendment/*/*": {
        "ApplicationSubmitAfter": [
            {
              "metadata": {
                "description": "Copy data from License to Amendment",
                "operators": {}
              },
              "preScript": "",
              "criteria": {
                "recordType": "Licenses/*/*/License"
              },
              "action": {
                "usageType": "copyFromParent",
                "CONTACTS": [
                  "ALL"
                ],
                "ASI": [
                  "ALL"
                ],
                "ASIT": [
                  "ALL"
                ],
                "CONDITIONS": [
                  "ALL"
                ],
                "ADDRESS": [],
                "Renewal": false,
                "keepExistingAPO": true,
                "RECORDDETAILS": true,
                "RECORDNAME": true,
                "PARCEL": false,
                "OWNER": false,
                "ADDITIONALINFO": false,
                "EDUCATION": false,
                "CONTEDUCATION": false,
                "EXAM": false,
                "DOCUMENT": false
              },
              "postScript": ""
            }
          ]
	},
"Licenses/Amendment/*/*": {
    "WorkflowTaskUpdateAfter": [
      {
        "preScript": "",
        "metadata": {
          "description": "Copy Education back to parent record once amendment is approved",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Modification Review"
          ],
          "status": [
            "Modification Request Approved"
          ],
          "recordType": "Licenses/Radon/*/*"
        },
        "action": {
          "usageType": "copyToParent",
          "Renewal": false,
          "CONTACTS": [
            "ALL"
          ],
          "ASI": [],
          "ASIT": [],
          "CONDITIONS": [
            "ALL"
          ],
          "ADDRESS": [],
          "LICENSEDPROFESSIONALS": ["ALL"],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
          "RECORDNAME": false,
          "PARCEL": false,
          "OWNER": false,
          "ADDITIONALINFO": false,
          "EDUCATION": true,
          "CONTEDUCATION": true,
          "EXAM": false,
          "DOCUMENT": false
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Permit/Special Event/Amendment*": {
        "ApplicationSubmitAfter": [
            {
              "metadata": {
                "description": "Copy data from Application to Amendment",
                "operators": {}
              },
              "preScript": "",
              "criteria": {
                "recordType": "Licenses/Permit/Special Event/Application"
              },
              "action": {
                "usageType": "copyFromParent",
                "CONTACTS": [
                  "ALL"
                ],
                "ASI": [
                  "ALL"
                ],
                "ASIT": [
                  "ALL"
                ],
                "CONDITIONS": [
                  "ALL"
                ],
                "ADDRESS": [],
                "Renewal": false,
                "keepExistingAPO": true,
                "RECORDDETAILS": true,
                "RECORDNAME": true,
                "PARCEL": false,
                "OWNER": false,
                "ADDITIONALINFO": false,
                "EDUCATION": false,
                "CONTEDUCATION": false,
                "EXAM": false,
                "DOCUMENT": false
              },
              "postScript": ""
            }
          ]
	},
    "Licenses/Business/Hotel-Motel-Lodging/Tax": {      
          "Pageflow": [
        {
          "preScript": "",
          "metadata": {
            "description": "Pageflow copy License Amendment Surrender",
            "operators": {}
          },
          "criteria": {
            "recordType": "Licenses/Business/Hotel-Motel-Lodging/License"
          },
          "action": {
            "usageType": "copyFromParent",
            "Renewal": false,
            "CONTACTS": [
              "ALL"
            ],
            "ASI": [],
            "ASIT": [],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "LICENSEDPROFESSIONALS": [
                "ALL"
            ],
            "ASSETS": [],
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": false,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    },
    "Licenses/Retail/Hotel or Caterer/Renewal": {      
          "Pageflow": [
        {
          "preScript": "",
          "metadata": {
            "description": "Pageflow copy License to Renewal",
            "operators": {}
          },
          "criteria": {
            "recordType": "Licenses/Retail/Hotel or Caterer/License"
          },
          "action": {
            "usageType": "copyFromParent",
            "Renewal": false,
            "CONTACTS": [
              "ALL"
            ],
            "ASI": ["ALL"],
            "ASIT": [],
            "CONDITIONS": [
              "ALL"
            ],
            "ADDRESS": [
              "ALL"
            ],
            "LICENSEDPROFESSIONALS": [
                "ALL"
            ],
            "ASSETS": [],
            "keepExistingAPO": true,
            "RECORDDETAILS": true,
            "RECORDNAME": true,
            "PARCEL": false,
            "OWNER": false,
            "ADDITIONALINFO": false,
            "EDUCATION": false,
            "CONTEDUCATION": false,
            "EXAM": false,
            "DOCUMENT": false
          },
          "postScript": ""
        }
      ]
    }
}
