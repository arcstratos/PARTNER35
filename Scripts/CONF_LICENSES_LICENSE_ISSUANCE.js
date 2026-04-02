{
    "Licenses/Animal/Dog/Application": {
    "ConvertToRealCAPAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {},
        "action": {
          "parentLicense": "Licenses/Animal/Dog/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/NYC/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/NYC/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Liquor/Off License/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "City Council Approval"
          ],
          "status": [
            "Approved - Issue License"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Liquor/Off License/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Business/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Business/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Electrician/Master/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Electrician/Master/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Cosmetology/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Application Status"
          ],
          "status": [
            "License Issued"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Cosmetology/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Animal/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Animal/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Liquor/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Liquor/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Body Artist/Application/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
            "License Issued",
          ]
        },
        "action": {
          "parentLicense": "Licenses/Body Artist/Permit/NA",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Body Art Studio/Application/NA": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
            "License Issued",
          ]
        },
        "action": {
          "parentLicense": "Licenses/Body Art Studio/Permit/NA",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
    "Licenses/Contractor/General/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Contractor/General/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "General Contractor",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
  "Licenses/Business/Restaurant/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Business/Restaurant/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
  "Licenses/Retail/Restaurant or Caterer/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Retail/Restaurant or Caterer/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
  "Licenses/Business/Hotel-Motel-Lodging/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Business/Hotel-Motel-Lodging/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
  "Licenses/Animal/Dog/SPApplication": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Animal/Dog/SPLicense",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "LIC_GENERAL",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/EnvironmentalHealth/Sanitarian/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Application Status"
          ],
          "status": [
            "License Issued"
          ]
        },
        "action": {
          "parentLicense": "Licenses/EnvironmentalHealth/Sanitarian/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Business",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Radon/Mitigation Specialist/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Radon/Mitigation Specialist/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Radon Mitigation Specialist",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Radon/Tester/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Radon/Tester/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Radon Tester",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Radon/Mitigation Contractor/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Radon/Mitigation Contractor/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Radon Mitigation Contractor",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Radon/Mitigation Course/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Radon/Mitigation Course/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Radon Mitigation Course Provider",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Radon/Laboratory/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Radon/Laboratory/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Radon Laboratory",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Behavioral Sciences/Addiction Counselor/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Behavioral Sciences/Addiction Counselor/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Athletic Trainer",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/EMS/EMT-I/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/EMS/EMT-I/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "EMT-I",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/EMS/Paramedic/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/EMS/Paramedic/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Paramedic",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Higher Education/Institution/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "OSHE Secretary Decision"
          ],
          "status": [
            "License Issued"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Higher Education/Institution/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "3 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Paramedic",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Tobacco/Wholesale/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Permit Issuance",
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
          "parentLicense": "Licenses/Tobacco/Wholesale/Permit",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "ABC_365DAY",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "",
          "contactType": "",
          "contactAddressType": ""
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/ABC/*/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/ABC/*/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "ABC_365DAY",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "",
          "contactType": "",
          "contactAddressType": ""
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Pharmacy/Pharmacist by Exam/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "Licenses/Pharmacy/Pharmacist/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Pharmacist",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "EnvHealth/Institutions/Child Care Worker/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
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
          "parentLicense": "EnvHealth/Institutions/Child Care Worker/Permit",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Child Care Worker",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Securities/Loan Broker/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Application Status"
          ],
          "status": [
            "License Issued"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Securities/Loan Broker/License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "2 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Loan Broker",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Securities/Loan Broker/Complaint": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Enforcement Case",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Disciplinary Counsel Review"
          ],
          "status": [
            "Case Open"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Securities/Enforcement/Case",
          "issuedStatus": "Under Investigation",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "",
          "expirationPeriod": "",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "Loan Broker",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Behavioral Sciences/LPC/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Temporary Permit Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "License Issuance"
          ],
          "status": [
            "Temporary Permit Issued"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Behavioral Sciences/LPC/Temporary Permit",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "6 MONTH TEMP",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Licensed Professional Counselor",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Behavioral Sciences/LPC/Temporary Permit": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Provisional License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "Permit Status"
          ],
          "status": [
            "Promoted to Provisional"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Behavioral Sciences/LPC/Provisional License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "3 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Licensed Professional Counselor",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  },
          "Licenses/Behavioral Sciences/LPC/Provisional License": {
    "WorkflowTaskUpdateAfter": [
      {
        "metadata": {
          "description": "Full License Issuance",
          "operators": {}
        },
        "preScript": "",
        "criteria": {
          "task": [
            "License Status"
          ],
          "status": [
            "Promoted to Full"
          ]
        },
        "action": {
          "parentLicense": "Licenses/Behavioral Sciences/LPC/Full License",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "3 YR ISSUE",
          "copyContacts": [
            "ALL"
          ],
          "createLP": true,
          "licenseTable": "",
          "refLPType": "Licensed Professional Counselor",
          "contactType": "Applicant",
          "contactAddressType": "Mailing"
        },
        "postScript": ""
      }
    ]
  }
}