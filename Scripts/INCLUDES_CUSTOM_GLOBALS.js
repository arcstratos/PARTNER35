// INCLUDES_CUSTOM_GLOBALS

// developer user names go here if they want showDebug turned
var developerUserAccounts = [
    'ADMIN'
    , 'LICADMIN'
    , 'JPLAISTED'
    , 'WILEYJ1'
    , 'RUSHERM'
    , 'MLINSCHEID'
    , 'MOORED29'
    , 'ANBUCHOZHANK'
    , 'HAWKINSD10'
    , 'PATTERSONS4'
    , 'KATUNDUZ'
    , 'MASONA11'
    , 'VANLANDUYTJ'
    , 'JAQUINO'
];

// note that the + "" is necessary because that forces it to have a type of String
// and it does a strict comparison, so without that it fails
if (developerUserAccounts.indexOf(currentUserID + "") > -1) {
	showDebug = true;
} else {
	showDebug = false;
}

var environment = lookup("Environment", "Environment");
var ENVIRON = environment;

var LICENSESTATE = 'MI';
var agencyReplyEmail = "noreply@accela.com"; //"LARA-BPL-TEST@michigan.gov"; // Production Email : LARA-BPL@michigan.gov
var sysFromEmail = agencyReplyEmail;

var acaURL = lookup("ACA_CONFIGS","ACA_SITE");
acaURL = acaURL.substr(8,acaURL.toUpperCase().indexOf("/ADMIN"));

