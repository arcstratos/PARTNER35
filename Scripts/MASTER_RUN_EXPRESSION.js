/*------------------------------------------------------------------------------------------------------/
| Program : MASTER_RUN_EXPRESSION.js
|
| Usage   : Expression Builder Script that will run other scripts stored in the system as the expression. 
|           It uses the expression name, put the name of the script you want to run in the name after
|           "_RUN_" i.e., BLD_COMM_RUN_[scriptName].
|
| Client  : N/A
| Action# : N/A
|
| Author: Jeremiah Johnson 
|
/------------------------------------------------------------------------------------------------------*/

function getScriptText(vScriptName, servProvCode, useProductScripts) {
    if (!servProvCode)
        servProvCode = aa.getServiceProviderCode();
    vScriptName = vScriptName.toUpperCase();
    var emseBiz = aa.proxyInvoker.newInstance("com.accela.aa.emse.emse.EMSEBusiness").getOutput();
    try {
        if (useProductScripts) {
            var emseScript = emseBiz.getMasterScript(aa.getServiceProviderCode(), vScriptName);
        } else {
            var emseScript = emseBiz.getScriptByPK(aa.getServiceProviderCode(), vScriptName, "ADMIN");
        }
        return emseScript.getScriptText() + "";
    } catch (err) {
        return "";
    }
}

function exploreObjectInExpression(objExplore) {
    expression.addMessage("Methods:");
    for (var x in objExplore) {
        if (typeof (objExplore[x]) == "function")
            expression.addMessage("   " + x);
    }

    expression.addMessage("");
    expression.addMessage("Properties:");
    for (var y in objExplore) {
        if (typeof (objExplore[y]) != "function")
            expression.addMessage("   " + y + " = " + objExplore[y]);
    }
}

var isFormExpression = false;
var msg = "";
aa = expression.getScriptRoot();
var servProvCode = expression.getValue("$$servProvCode$$").value;
var SCRIPT_VERSION = "3.2.2";
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS", servProvCode, true));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS", servProvCode, true));
eval(getScriptText("INCLUDES_CUSTOM", servProvCode, true));
eval(getScriptText("INCLUDES_EXPRESSIONS", servProvCode, false));
var servProvCode = expression.getValue("$$servProvCode$$").value;
var returnMessage = "";

var toPrecision = function (value) {
    var multiplier = 10000;
    return Math.round(value * multiplier) / multiplier;
};

function addDate(iDate, nDays) {
    if (isNaN(nDays)) {
        throw ("Day is a invalid number!");
    }
    return expression.addDate(iDate, parseInt(nDays));
}

function diffDate(iDate1, iDate2) {
    return expression.diffDate(iDate1, iDate2);
}

function parseDate(dateString) {
    return expression.parseDate(dateString);
}

function formatDate(dateString, pattern) {
    if (dateString == null || dateString == '') {
        return '';
    }
    return expression.formatDate(dateString, pattern);
}

try {
    var cId1 = expression.getValue("$$capID1$$").value;
    var cId2 = expression.getValue("$$capID2$$").value;
    var cId3 = expression.getValue("$$capID3$$").value;
    var capId = aa.cap.getCapID(cId1, cId2, cId3).getOutput();

    //NOTE: declare the ASI variables you plan to use in the called script here

    var totalRowCount = expression.getTotalRowCount();
    var expressionName = expression.getExpressionName();
    var script = expressionName.substring(expressionName.indexOf("_RUN_") + 5);

    var scriptCode = getScriptText(script, servProvCode, false);

    if (scriptCode != "") {
        eval(scriptCode); //expression.includeScript(script);
    } else {
        expression.addMessage("**WARNING** No script by the name of " + script + " can be found in the system.  Check the configuration of the expression called " + expressionName + "!");
    }


} catch (e) {
    expression.addMessage("Error in expression: " + expressionName + "| Message: " + e.message + "| Line: " + e.lineNumber);
}