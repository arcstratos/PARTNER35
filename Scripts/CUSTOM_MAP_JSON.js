var config = {
"Default": {   
                 "operationalLayer": [{
     "operationalLayerURL":                             "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/FeatureServer/24",
                         "operationalLaerUIDField": "ID",
                         "operationalLayerOBJECTIDField": "OBJECTID",
                         "operationalLayerTitle": "Road Centerlines",
                         "operationalLayerOutFields": ["*"],
                         "operationalLayerOutputDisplay": ["STREET_NAM"]
                 }],
                 "showWidgetsLocate": true,
                 "showWidgetsHome": true,
                 "showWidgetsSearch": true,
                 "showWidgetsBasemap": true,
                 "geocodingService": {
                         "geolocator": [{
                                 "name": "ArcGIS World Geocoding Service",
                                 "url": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer",
                                 "singleLineFieldName": "SingleLine",
                                 "outFields": [
                                         "Addr_type"
                                 ],
                                 "exactMatch": true,
                                 "placeholder": "Enter an address"
                         }]
                 },
                 "accelaDataFieldToStoreUID": "CenterlineIds",
                 "accelaDataFieldToStoreDisplayFeatureInformaiton": "RoadNames",
                 "baseMaps": {
                         "useEsriBasemaps": true,
                         "defaultEsriBasemap": "streets-vector"
                 }
         },
    "Parking Encroachment Permit":{   
        "operationalLayer": [{
            "operationalLayerURL":  "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/FeatureServer/30",
            "operationalLayerUIDField": "OBJECTID",
            "operationalLayerOBJECTIDField": "OBJECTID",
            "operationalLayerTitle": "Point Edit Layer",
            "operationalLayerOutFields": ["*"],
            "operationalLayerOutputDisplay": ["OBJECTID"]
          }
        ],
        "showWidgetsLocate": true,
        "showWidgetsHome": true,
        "showWidgetsSearch": true,
        "showWidgetsBasemap": true,
        "geocodingService": {
          "geolocator": [{
              "name": "ArcGIS World Geocoding Service",
              "url": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer",
              "singleLineFieldName": "SingleLine",
              "outFields": [
                "Addr_type"
              ],
              "exactMatch": true,
              "placeholder": "Enter an address"
            }
          ]
        },
        "accelaDataFieldToStoreXCoord": "Longitude",
        "accelaDataFieldToStoreYCoord": "Latitude",
        "mapType": "createPoint",
        "baseMaps": {
          "useEsriBasemaps": true,
          "defaultEsriBasemap": "streets-vector"
        }
    },
    "PW_Street Cut":{   
        "operationalLayer": [{
            "operationalLayerURL":  "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/MapServer/24",
            "operationalLayerUIDField": "ID",
            "operationalLayerOBJECTIDField": "OBJECTID",
            "operationalLayerTitle": "Road Centerlines",
            "operationalLayerOutFields": ["*"],
            "operationalLayerOutputDisplay": ["ID"]
          }
        ],
        "showWidgetsLocate": true,
        "showWidgetsHome": true,
        "showWidgetsSearch": true,
        "showWidgetsBasemap": true,
        "geocodingService": {
          "geolocator": [{
              "name": "ArcGIS World Geocoding Service",
              "url": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer",
              "singleLineFieldName": "SingleLine",
              "outFields": [
                "Addr_type"
              ],
              "exactMatch": true,
              "placeholder": "Enter an address"
            }
          ]
        },
        "accelaDataFieldToStoreUID": "LocationID",
        "accelaDataFieldToStoreDisplayFeatureInformaiton": "Select Street Segment",
        "mapType": "rectangleSelect",
        "baseMaps": {
          "useEsriBasemaps": true,
          "defaultEsriBasemap": "streets-vector"
        }
    },
    "GDOT GPAS":{   
        "operationalLayer": [{
            "operationalLayerURL":  "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/FeatureServer/30",
            "operationalLayerUIDField": "OBJECTID",
            "operationalLayerOBJECTIDField": "OBJECTID",
            "operationalLayerTitle": "Point Edit Layer",
            "operationalLayerOutFields": ["*"],
            "operationalLayerOutputDisplay": ["OBJECTID"]
          }
        ],
        "showWidgetsLocate": true,
        "showWidgetsHome": true,
        "showWidgetsSearch": true,
        "showWidgetsBasemap": true,
        "geocodingService": {
          "geolocator": [{
              "name": "ArcGIS World Geocoding Service",
              "url": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer",
              "singleLineFieldName": "SingleLine",
              "outFields": [
                "Addr_type"
              ],
              "exactMatch": true,
              "placeholder": "Enter an address"
            }
          ]
        },
        "accelaDataFieldToStoreXCoord": "Longitude",
        "accelaDataFieldToStoreYCoord": "Latitude",
        "mapType": "createPoint",
        "baseMaps": {
          "useEsriBasemaps": true,
          "defaultEsriBasemap": "streets-vector"
        }
    },
    "Landlord Registration":{   
        "operationalLayer": [{
            "operationalLayerURL":  "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/MapServer/3",
            "operationalLayerUIDField": "OBJECTID",
            "operationalLayerOBJECTIDField": "OBJECTID",
            "operationalLayerTitle": "Address Points",
            "operationalLayerOutFields": ["*"],
            "operationalLayerOutputDisplay": ["FULLADDRES"]
          }
        ],
        "showWidgetsLocate": true,
        "showWidgetsHome": true,
        "showWidgetsSearch": true,
        "showWidgetsBasemap": true,
        "geocodingService": {
          "geolocator": [{
              "name": "ArcGIS World Geocoding Service",
              "url": "https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer",
              "singleLineFieldName": "SingleLine",
              "outFields": [
                "Addr_type"
              ],
              "exactMatch": true,
              "placeholder": "Enter an address"
            }
          ]
        },
        "accelaDataFieldToStoreUID": "Address ID",
        "accelaDataFieldToStoreDisplayFeatureInformaiton": "Selected Addresses",
        "mapType": "rectangleSelect",
        "baseMaps": {
          "useEsriBasemaps": true,
          "defaultEsriBasemap": "streets-vector"
        }
    },
        "version": "1.1"
  }
 aa.env.setValue("map_config", config);