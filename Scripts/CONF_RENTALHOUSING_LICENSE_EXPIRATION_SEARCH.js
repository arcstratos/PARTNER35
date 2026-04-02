{
  "aboutToExpireSearchRules": {
    "searchCriteria": {
      "searchByRecordGroup":"RentalHousing",
      "searchByRecordType":"*",
      "searchByRecordSubType":"*",
      "searchByRecordCategory":"License",
      "searchStatus": "Active",
      "searchByDaysOut": 60,
      "searchByFromDate": false,
      "searchByToDate": false,
      "expiringInterval":"nextquarter",
      "notificationConfScript":"CONF_RENTALHOUSING_LICENSE_EXPIRATION_NOTICE",
      "firstNotice": "60 Day Notice",
      "excludeRecordType": [],
      "excludeRecordStatus": [{
          "status": "Withdrawn"
        },
        {
          "status": "Deceased"
        }
      ],
      "adminEmail": "jaquino@accela.com",
      "batchResultEmailTemplate": "BATCH_LICENSE_RENEWAL_RESULTS"
    }
  },
  "expirationNoticeSearchRules": {
    "searchCriteria": {
      "searchByRecordGroup":"RentalHousing",
      "searchByRecordType":"*",
      "searchByRecordSubType":"*",
      "searchByRecordCategory":"License",      
      "searchByRecordStatus":"",
      "searchByDaysOut": 60,
      "searchByFromDate": false,
      "searchByToDate": false,
      "notificationConfScript":"CONF_RENTALHOUSING_LICENSE_EXPIRATION_NOTICE",      
      "excludeRecordType": [],
      "excludeRecordStatus": [{
          "status": "Withdrawn"
        },
        {
          "status": "Deceased"
        }
      ],
      "adminEmail": "jaquino@accela.com",
      "batchResultEmailTemplate": "BATCH_LICENSE_RENEWAL_RESULTS"
    }
  }
}