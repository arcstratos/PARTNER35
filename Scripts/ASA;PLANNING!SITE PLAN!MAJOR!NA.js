			var elecCapId = createChild("Building", "Commercial", "Electrical", "NA", "");
            logDebug("Electrical Record: " + elecCapId);
            copyAddresses(capId, elecCapId);
			copyOwner(capId, elecCapId);
            editAppName(capName,elecCapId);
            
            var plumbCapId = createChild("Building", "Commercial", "Plumbing", "NA", "");
			logDebug("Plumbing Record: " + plumbCapId);
            copyAddresses(capId, plumbCapId);
			copyOwner(capId, plumbCapId);
            editAppName(capName,plumbCapId);
            
            var mechCapId = createChild("Building", "Commercial", "Mechanical", "NA", "");
            logDebug("Mechanical Record: " + mechCapId);
            copyAddresses(capId, mechCapId);
            editAppName(capName,plumbCapId);