{
    
    "Building/Elevator/TN/Application": {
      "WorkflowTaskUpdateAfter": [
        {
          "metadata": {
            "description": "Copy data from App to Permit",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "task": [
              "Permit Issuance"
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
    "Building/Elevator/TN/Renewal": {
      "ApplicationSubmitAfter": [
        {
          "metadata": {
            "description": "Copy data from License to Renewal",
            "operators": {}
          },
          "preScript": "",
          "criteria": {
            "recordType": "Building/Elevator/TN/Permit"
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
            "recordType": "Building/*/*/Permit"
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
  "Building/Elevator/TN/Amendment": {
    "Pageflow": [
      {
        "preScript": "",
        "metadata": {
          "description": "Pageflow copy LPs from parent",
          "operators": {}
        },
        "criteria": {
          "recordType": "Building/Elevator/TN/Permit"
        },
        "action": {
          "usageType": "copyFromParent",
          "Renewal": false,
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
          "LICENSEDPROFESSIONALS": [
            "ALL"
          ],
          "ASSETS": [],
          "keepExistingAPO": true,
          "RECORDDETAILS": true,
          "RECORDNAME": true,
          "PARCEL": true,
          "OWNER": true,
          "ADDITIONALINFO": true,
          "EDUCATION": true,
          "CONTEDUCATION": true,
          "EXAM": true,
          "DOCUMENT": true
        },
        "postScript": ""
      }
    ],
    "WorkflowTaskUpdateAfter": [
      {
        "preScript": "",
        "metadata": {
          "description": "Copy Building Amendment Contact Info on Workflow Task Modification Review - Status Modification Request Approved",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Modification Review"
          ],
          "status": [
            "Modification Request Approved"
          ],
          "recordType": "Building/Elevator/TN/*"
        },
        "action": {
          "usageType": "copyToParent",
          "Renewal": false,
          "CONTACTS": [],
          "ASI": [],
          "ASIT": [],
          "CONDITIONS": [
            "ALL"
          ],
          "ADDRESS": [],
          "LICENSEDPROFESSIONALS": [
            "ALL"
          ],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
          "RECORDNAME": false,
          "PARCEL": false,
          "OWNER": false,
          "ADDITIONALINFO": false,
          "EDUCATION": false,
          "CONTEDUCATION": false,
          "EXAM": false,
          "DOCUMENT": true
        },
        "postScript": ""
      }
    ]
  },
  "Building/Amendment/Contact Info/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "preScript": "",
        "metadata": {
          "description": "Copy new Contact Info back to parent record once modification request is approved",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Modification Review"
          ],
          "status": [
            "Modification Request Approved"
          ],
          "recordType": "Building/*/*/*"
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
          "LICENSEDPROFESSIONALS": [],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
          "RECORDNAME": false,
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
          "description": "Copy Contact Info from parent record to amendment record",
          "operators": {}
        },
        "criteria": {
          "recordType": "Building/*/*/*"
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
          "ADDRESS": [],
          "LICENSEDPROFESSIONALS": [],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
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
  "Building/Amendment/Licensed Professional/NA": {
    "Pageflow": [
      {
        "preScript": "",
        "metadata": {
          "description": "Pageflow copy LPs from parent",
          "operators": {}
        },
        "criteria": {
          "recordType": "Building/*/*/*"
        },
        "action": {
          "usageType": "copyFromParent",
          "Renewal": false,
          "CONTACTS": [],
          "ASI": [],
          "ASIT": [],
          "CONDITIONS": [],
          "ADDRESS": [],
          "LICENSEDPROFESSIONALS": [
            "ALL"
          ],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
          "RECORDNAME": false,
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
    "WorkflowTaskUpdateAfter": [
      {
        "preScript": "",
        "metadata": {
          "description": "Copy Building Amendment Contact Info on Workflow Task Modification Review - Status Modification Request Approved",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Modification Review"
          ],
          "status": [
            "Modification Request Approved"
          ],
          "recordType": "Building/*/*/*"
        },
        "action": {
          "usageType": "copyToParent",
          "Renewal": false,
          "CONTACTS": [],
          "ASI": [],
          "ASIT": [],
          "CONDITIONS": [
            "ALL"
          ],
          "ADDRESS": [],
          "LICENSEDPROFESSIONALS": [
            "ALL"
          ],
          "ASSETS": [],
          "keepExistingAPO": false,
          "RECORDDETAILS": false,
          "RECORDNAME": false,
          "PARCEL": false,
          "OWNER": false,
          "ADDITIONALINFO": false,
          "EDUCATION": false,
          "CONTEDUCATION": false,
          "EXAM": false,
          "DOCUMENT": true
        },
        "postScript": ""
      }
    ]
  }
}