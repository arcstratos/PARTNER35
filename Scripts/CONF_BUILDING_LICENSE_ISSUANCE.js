{
  "Building/Elevator/TN/Application": {
    "WorkflowTaskUpdateAfter": [
      {
        "preScript": "",
        "metadata": {
          "description": "Issues a Permit with the expirations date set to 180 days from the current date",
          "operators": {}
        },
        "criteria": {
          "task": [
            "Permit Issuance"
          ],
          "status": [
            "Issued"
          ]
        },
        "action": {
          "parentLicense": "Building/Elevator/TN/Permit",
          "issuedStatus": "Active",
          "copyCustomFields": [
            "ALL"
          ],
          "copyCustomTables": [
            "ALL"
          ],
          "expirationType": "Expiration Code",
          "expirationPeriod": "BLDG_STANDARD",
          "copyContacts": [
            "ALL"
          ],
          "createLP": false,
          "licenseTable": "",
          "refLPType": "",
          "contactType": "",
          "contactAddressType": ""
        },
        "postScript": "POST_LICENSE_ISSUE_BLD_ELEVATOR"
      }
    ]
  }
}