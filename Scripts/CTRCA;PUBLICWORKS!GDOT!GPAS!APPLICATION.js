function addGISObject(gisServiceName, gisLayerName, gisID)
{
    var thisCap = null;
        if (arguments.length > 3)
            thisCap = arguments[3]; 
        else
            thisCap = capId;
            var retval = aa.gis.addCapGISObject(thisCap, gisServiceName, gisLayerName, gisID); 
        if (retval.getSuccess()) {
            logDebug("(addGISObject) Successfully added GIS object: " + gisLayerName + "ID: " + gisID);
            return true;
        } else {
            logDebug("(addGISObject) **ERROR: Could not add GIS Object. Reason is: " + retval.getErrorType() + ":" + retval.getErrorMessage()); 
        return false;
        } 
}

try {
    // Get the Lon & Lat selected in ACA
    var lon = "" + getAppSpecific("Longitude");
    var lat = "" + getAppSpecific("Latitude");
    logDebug("LON: " + lon);
    logDebug("LAT: " + lat);
    // object to add
    var numeric = parseInt(getNextSequence("PointEditLayer"));
    logDebug ("Numeric: " + numeric);
    var attributesJSON = {
        "geometry": {
            "x": lon,
            "y": lat,
            "spatialReference": {
                wkid: 2226
            } // wkid of point esri feature layer (default 2234)
        },
        "attributes": {
            "NUMERIC": numeric
        }
    };
    // construct update features url
    var esriFeatureService = "https://arcgisserver.dev.accela.com/arcgis/rest/services/Metropolis/FeatureServer/30";
    var url = esriFeatureService + "/addFeatures?f=PJSON";
    var postParams = aa.httpClient.initPostParameters();
    var updateFeatureArray = new Array();
    var objID;
    updateFeatureArray.push(attributesJSON);
    var geomParam = JSON.stringify(updateFeatureArray);
    logDebug("addFeatureArray: " + geomParam);
    postParams.put("features", geomParam);
    try {
        var result = aa.httpClient.post(url, postParams);
        if (result.getSuccess()) {
            response = result.getOutput();
            logDebug("Add Features Response: " + response);
            var resObj = JSON.parse(response);
            objID = resObj["addResults"][0]["objectId"];
            logDebug("OBJECTID: " + objID);
        } else {
            //throw error
            error = "ArcGIS server connection failed";
            logDebug("ERROR: " + error);
            logDebug("Err Msg: " + result.getErrorMessage());
            //return 0;
        }
    } catch (e) {
        logDebug("Error executing spatial query: " + e)
        // ideally don't use objectid - use stable unique identifier
    }
    // Relate the objectID to the record
    addGISObject("STDDEMOV2", "Point Edit Layer", objID);
} catch (err) {
    logDebug("A JavaScript Error occurred in CTRCA:ServiceRequest/Street Cut/NA/NA: " + err.message);
}