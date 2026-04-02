/*------------------------------------------------------------------------------------------------------/
| Program       : SR_DATE_CALCS
|
| Usage         : this script is used perfrom date calculations on the SR Investigation Record
| Notes         : service script to be called from Rest API 
| Created by    : Deanna Hoops
 
/------------------------------------------------------------------------------------------------------*/
 
function getScriptText(scriptCode) {
    var service = com.accela.aa.emse.dom.service.CachedService.getInstance().getEMSEService();
    try {
        var r = service.getScriptByPK(aa.getServiceProviderCode(), scriptCode, "ADMIN");
        return r.getScriptText() + ""
    } catch (i) {
        return ""
    }
}
var SCRIPT_VERSION = 3.0;
 
eval(getScriptText("INCLUDES_ACCELA_FUNCTIONS"));
eval(getScriptText("INCLUDES_ACCELA_GLOBALS"));
 
logDebug = function(x) {
    aa.print("DEBUG:" + x)
}

arrExclEvents = ["WEEKEND", "HOLIDAY"];
inspCalendar = "Agency WorkDay";
 
try {
 
    var altID = aa.env.getValue("SRAltID");
    var capIdResult = aa.cap.getCapID(altID);
    if (capIdResult.getSuccess()) {
        capId = capIdResult.getOutput();
        sRType = getAppSpecific("SR Type", capId);
        requestFor = getAppSpecific("Service Type", capId);
        if (sRType == "Containers") {
			switch ("" + requestFor) {
				case "New Container Request" :
				case "Temporary Service" :
				case "Change in Service Level" :
					RSPScheduledDate = getAppSpecific("RSP Scheduled Date", capId);
					RSPScheduledTime = getAppSpecific("RSP Scheduled Time", capId);
					if (RSPScheduledDate && RSPScheduledDate != "") {
						editAppSpecific("Required Closed Date", dateAddWorking_LASAN(RSPScheduledDate, 6, true), capId);
						editAppSpecific("Required Closed Time", "00:00", capId);
					}
					else {
						createDate = getAppSpecific("Creation Date", capId);
						createTime = getAppSpecific("Creation Time", capId);
						if (createTime && createTime != "" && createDate && createDate != "") {
							editAppSpecific("Required Closed Date", dateAddWorking_LASAN(createDate, 6, true), capId);
							editAppSpecific("Required Closed Time", "00:00", capId);	
						}
                    }
					break;
				case "Graffiti":
					createDate = getAppSpecific("Creation Date", capId);
					createTime = getAppSpecific("Creation Time", capId);
					if (createTime && createTime != "" && createDate && createDate != "") {
						logDebug("Creation Date = " + createDate);
						editAppSpecific("Required Closed Date", dateAddWorking_LASAN(createDate, 6, true), capId);
						editAppSpecific("Required Closed Time", "00:00", capId);	
                    }
					break;					
				case "Cleaning" :	
					RSPScheduledDate = getAppSpecific("RSP Scheduled Date", capId);
					RSPScheduledTime = getAppSpecific("RSP Scheduled Time", capId);
					if (RSPScheduledDate && RSPScheduledDate != "") {
						editAppSpecific("Required Closed Date", dateAddWorking_LASAN(RSPScheduledDate, 3, true), capId);
						editAppSpecific("Required Closed Time", "00:00", capId);
					}
					else {
						createDate = getAppSpecific("Creation Date", capId);
						createTime = getAppSpecific("Creation Time", capId);
						if (createTime && createTime != "" && createDate && createDate != "") {
							editAppSpecific("Required Closed Date", dateAddWorking_LASAN(createDate, 3, true), capId);
							editAppSpecific("Required Closed Time", "00:00", capId);	
						}
                    }
					break;
				case "Container Replacement/Repair" :
					createDate = getAppSpecific("Creation Date", capId);
					createTime = getAppSpecific("Creation Time", capId);
					if (createTime && createTime != "" && createDate && createDate != "") {
						editAppSpecific("Required Closed Date", dateAddWorking_LASAN(createDate, 3, true), capId);
						editAppSpecific("Required Closed Time", "00:00", capId);	
                    }
					break;
			}
        }
        else {
            if (sRType == "Service Not Complete") {
                createDate = getAppSpecific("Creation Date", capId);
                createTime = getAppSpecific("Creation Time", capId);
                if (createTime && createTime != "" && createDate && createDate != "") {
                    timePieces = createTime.split(":");
                    if (parseInt(timePieces[0], 10) < 14) {
                        editAppSpecific("Required Closed Date", createDate, capId);
                        editAppSpecific("Required Closed Time", "18:00", capId);
                    }
                    else {
                        editAppSpecific("Required Closed Date", dateAdd(createDate, 1), capId);
                        editAppSpecific("Required Closed Time", "10:00", capId);
                    }
                }           
            }
        }
        // Time to Service Days  and Hours
        calcTimeToService();

		// Time Past Required Days
        timePastDays = 0;
        timePastHours = 0;
		reqClosedDate = getAppSpecific("Required Closed Date", capId);
		reqClosedTime = getAppSpecific("Required Closed Time", capId);
		if (reqClosedDate && reqClosedTime != "" && completeDate && completeDate != "") {
			reqClosedDateJS = new Date(reqClosedDate + " " + reqClosedTime);
			completeDateJS = new Date(completeDate + " " + completeTime);
			diff = completeDateJS.getTime() - reqClosedDateJS.getTime();			
			if (diff <= 0) diff = 0;
            days = Math.floor(diff / (1000 * 60 * 60 * 24));
            timePastDays = (days).toFixed(0)
            hours = (diff - (days * 1000 * 60 * 60 * 24)) / (1000 * 60 * 60);
            timePastHours = (hours).toFixed(2);
			editAppSpecific("Time Past Required Days", "" + (days).toFixed(0), capId);
			editAppSpecific("Time Past Required Hours", "" +  (hours).toFixed(2), capId);		
        }
        calcPotentialLDAmount(timePastDays, timePastHours);
    }
	else {
		aa.print("Could not find altID " + altID);
	}
    aa.env.setValue("SUCCESS", true)
} catch (e) {
    aa.env.setValue("SUCCESS", false)
    logDebug("ERROR:" + e)
    aa.env.setValue("ERROR", e + "")
}

function calcPotentialLDAmount(timePastDays, timePastHours) {
    SRInvestType = getAppSpecific("SR Investigation Type", capId);
    switch ("" + SRInvestType) {
		case "Failure to Deliver Container(s)":             
            editAppSpecific("Potential LD Amount", "200.00", capId);
            break;
        case "Failure to Remove Graffiti per Section 3.20.5.1":  
        case "Failure to Repair or Replace Container(s)":
		case "Failure to Clean Vehicle":
		case "Failure to Clean Spillage or Litter During Collection":

			editAppSpecific("Potential LD Amount", "100.00", capId);      
			break;
        case "Failure to Collect a Missed Collection per Section 3.7":
			var amt = 100;
			if (timePastDays > 1) 
				amt += (timePastDays) * 200;
			editAppSpecific("Potential LD Amount", "" + amt, capId);
            break;
        case "Collection Outside of Allowed Hours of Operation": 
		case "Improperly Covered Material in Vehicle":
		case "Use of Profanity or Hate Speech":
			editAppSpecific("Potential LD Amount", "300.00", capId);
			break;
		case "Failure to Service Abandoned Account per Section 8.5":
			editAppSpecific("Potential LD Amount", "" + (100 * timePastDays), capId);
			break;
		case "Material Stream Mismanagement":
			editAppSpecific("Potential LD Amount", "1000.00", capId);
			break;
		case "Failure to Repair Property Damage Not Repaired per Section 3.10":
		case "Unauthorized Collection from City or Other Franchisee Customer(s)":
			editAppSpecific("Potential LD Amount", "500.00", capId);
			break;
		default :
			logDebug("No LD amount rule specified for SR Investigation type : " + SRInvestType);
    }
 
}

function calcTimeToService() {
    
    completeDate = getAppSpecific("Completion Date", capId);
    completeTime = getAppSpecific("Completion Time", capId);
    createDate = getAppSpecific("Creation Date", capId);
    createTime = getAppSpecific("Creation Time", capId);
    if (completeDate && completeDate != "" && createDate && createDate != "") {
        completeDateJS = new Date(completeDate + " " + completeTime);
        createDateJS = new Date(createDate + " " + createTime);
        diff = diffMinusNotWorking(completeDateJS, createDateJS);
        if (createTime && createTime != "" && completeTime && completeTime != "") {
            createTimePieces = createTime.split(":");
            completeTimePieces = completeTime.split(":");
            if (createTimePieces[0] > completeTimePieces[0] || (createTimePieces[0] == completeTimePieces[0] && createTimePieces[1] > completeTimePieces[1])) {
                diff = diff - (24 * 60 * 60 * 1000); // 24 hours
            }

            if (diff <= 0) diff = 0;
            days = Math.floor(diff / (1000 * 60 * 60 * 24));
            aa.print("Time to service days = " + days);
            hours = (diff - (days * 1000 * 60 * 60 * 24)) / (1000 * 60 * 60);
            aa.print("Time to service hours " + hours);
            editAppSpecific("Time To Service Days", "" + (days).toFixed(0), capId);
            editAppSpecific("Time to Service Hours", "" + (hours).toFixed(2), capId);
        }
    }
}


function diffMinusNotWorking(d1, d2) {
	// this assumes the start date and the end date are never on non-working day
	if (d1.getTime() < d2.getTime()) {
		diff = d1.getTime() - d2.getTime();
		startDate = jsDateToASIDate(d1); // start date without the time portion
		endDate = jsDateToASIDate(d2); // endDate without the time portion
	}
	else {
		diff = d2.getTime() - d1.getTime();
		startDate = jsDateToASIDate(d2);
		endDate = jsDateToASIDate(d1); // endDate without the time portion
	}
	endDateJS = new Date(endDate);
	startDateJS = new Date(startDate);
	if (startDateJS.getTime() == endDateJS.getTime()) return diff;
	// for each day between these two dates that is a working day, subratct 24 hours
	numberOfNonWorkDays = 0;
	count = 0;
	nextDay = dateAdd(startDate, 1);
	while (true) {
		nextDay = dateAdd(nextDay, 1);
		if (!isWorkingDay_Calendar(nextDay)) {
			numberOfNonWorkDays++;
		}
		nextDayJS = new Date(nextDay);
		if (nextDayJS.getTime() >= endDateJS.getTime()) break;
		if (count > 100) break;
		count++;
	}
	aa.print("Number of non work days is " + numberOfNonWorkDays);
	diff = Math.abs(diff) - (numberOfNonWorkDays*1000*60*60*24);
	return diff;
}
 

function dateAddWorking_LASAN(td, amt)
// perform date arithmetic on a string
// td can be "mm/dd/yyyy" (or any string that will convert to JS date)
// amt can be positive or negative (5, -3) days
// if optional parameter #3 is present, use working days only
{

	var useWorking = false;
	if (arguments.length == 3)
		useWorking = true;

	if (!td)
		dDate = new Date();
	else
		dDate = convertDate(td);

	var i = 0;
	if (useWorking)
		if (!aa.calendar.getNextWorkDay) {
			logDebug("getNextWorkDay function is only available in Accela Automation 6.3.2 or higher.");
			while (i < Math.abs(amt)) {
				dDate.setDate(dDate.getDate() + parseInt((amt > 0 ? 1 : -1), 10));
				if (dDate.getDay() > 0 && dDate.getDay() < 6)
					i++
			}
		} else {
			// if the start day is a non-business day, move to the next business day, do not increment by 1
			if (!isWorkingDay_Calendar(aa.date.parseDate(dDate.getMonth() + 1 + "/" + dDate.getDate() + "/" + dDate.getFullYear()))) {
				logDebug("Start day is not a working day");
				nextDay = new Date(dateAdd(dDate.getMonth() + 1 + "/" + dDate.getDate() + "/" + dDate.getFullYear(), 1));
				nextAADate = aa.date.parseDate(nextDay.getMonth() + 1 + "/" + nextDay.getDate() + "/" + nextDay.getFullYear());
				dDate = new Date(nextWorkingDay_Calendar(nextAADate));
			}
			lastWorkingDay = dDate;
		//	aa.print("setting last working day to " + dDate);
			endingOnNonWorkDay = false;
			while (i < Math.abs(amt)) {
				if (amt > 0) {
					nextDay = new Date(dateAdd(dDate.getMonth() + 1 + "/" + dDate.getDate() + "/" + dDate.getFullYear(), 1));
					nextAADate = aa.date.parseDate(nextDay.getMonth() + 1 + "/" + nextDay.getDate() + "/" + nextDay.getFullYear());
					if (isWorkingDay_Calendar(nextAADate)) {
							dDate = nextDay;
							lastWorkingDay = nextDay;
						//	aa.print("setting last working day to " + lastWorkingDay);
							i++;
					}
					else {
						//logDebug("next day is not a workday");
						if (i == (amt-1)) {
						//	aa.print("Returning last working day of " + lastWorkingDay);
							endingOnNonWorkDay = true;
							break;
						}
						else {
							nextWorkingDay = new Date(nextWorkingDay_Calendar(nextAADate));
							//aa.print("Next working day = " + nextWorkingDay);
							dDate = nextWorkingDay;
							i++;
						}
					}
				}								
			}
			if (endingOnNonWorkDay) {
				// SR has to close before the non workday begins, i.e that non working day at 12:00 AM
				dDate = new Date(dateAdd(lastWorkingDay.getMonth() + 1 + "/" + lastWorkingDay.getDate() + "/" + lastWorkingDay.getFullYear(), 1));
			}
			else {
				dDate = lastWorkingDay;
			}
		}
	else
		dDate.setDate(dDate.getDate() + parseInt(amt, 10));

	return (dDate.getMonth() + 1) + "/" + dDate.getDate() + "/" + dDate.getFullYear();
} 


/*===========================================
Title : nextWorkingDay_Calendar
Purpose : Gets the next working date based on the provided classic admin calendar
Author : Lynda Wacht
Functional Area : Dates
Description : NOTE: This script can only be used with calendars created in
    Classic Admin--meeting calendars can be accessed via a different function.
Reviewed By : 
Script Type : EMSE
General Purpose/Client Specific : General
Client developed for : 
Parameters : 
    chkDate: Date:  Date to check
    inspCalendar: Text: Inspector Calendar (from Classic, not V360)
    arrExclEvents == Array of event types that you wish to exclude.
=========================================== */
function nextWorkingDay_Calendar(parChkDate){
try{
    var chkDate = convertDate(parChkDate);
    // Now look up the calendars that are going to be excluded.
    // expected return is the calendar ID's
    arrCalendars = aa.calendar.getCalendarNames().getOutput();
    var timesThrough = 0;
    while(timesThrough<14){ //should have at least one working day in two weeks
        var isWorkingDate=true;
        for(x in arrCalendars){
        // IF the name of the calendar is included in the list we need the
        // events from that calendar
            if(arrCalendars[x].getCalendarName()==inspCalendar){
				var chkMonth = chkDate.getMonth()+1;
				if(chkMonth==13)chkMonth=1;
				chkYear = chkDate.getFullYear();
				currYear = new Date().getYear() + 1900;
				if (chkYear < currYear) chkYear = currYear;
				currCalendarResult = aa.calendar.getEventSeriesByCalendarID(arrCalendars[x].getCalendarID(),chkYear,chkMonth);
				if (currCalendarResult.getSuccess()) {
					currCalendar = currCalendarResult.getOutput();
					if(currCalendar==null){
						logDebug("No events found on calendar " + arrCalendars[x].getCalendarName + " Year " + chkYear + " Month " + chkMonth);
						isWorkingDate=true;
					}
					else {
						for(b in currCalendar){
							// Get the event details
							var evtDateDate =currCalendar[b].getStartDate();
							var thisEvent = currCalendar[b];
							var evtType = currCalendar[b].getEventType();
							var evtDay = evtDateDate.getDate();					
							var chkDay = chkDate.getDate();
							if(exists(evtType,arrExclEvents) && evtDay==chkDay){
								isWorkingDate=false;
								break;
							}	
						}
					}
				}
				else logDebug("Error getting event series = " + currCalendarResult.getErrorMessage());
			}
        }
        if(!isWorkingDate){
            chkDate= convertDate(dateAdd(chkDate,1));
            timesThrough++;
        }else{
            timesThrough=15;
        }
    }
    if(isWorkingDate){
        return chkDate; 
    }else{
        return false;
    }
     
}catch (err) {
    logDebug("A JavaScript Error occurred: nextWorkingDay_Calendar: " + err.message);
    logDebug(err.stack)
}};
 
function isWorkingDay_Calendar(parChkDate){
	try{
		var chkDate = convertDate(parChkDate);
		// Now look up the calendars that are going to be excluded.
		// expected return is the calendar ID's
		arrCalendars = aa.calendar.getCalendarNames().getOutput();
		var isWorkingDate=true;
		for(x in arrCalendars){
			// IF the name of the calendar is included in the list we need the
			// events from that calendar
			if("" + arrCalendars[x].getCalendarName()== "" + inspCalendar){		
				var chkMonth = chkDate.getMonth()+1;
				if(chkMonth==13)chkMonth=1;
				chkYear = chkDate.getFullYear();
				currYear = new Date().getYear() + 1900;
				currCalendarResult = aa.calendar.getEventSeriesByCalendarID(arrCalendars[x].getCalendarID(),chkYear,chkMonth);
				if (currCalendarResult.getSuccess()) {
					currCalendar = currCalendarResult.getOutput();
					if(currCalendar==null){
						isWorkingDate=true;
					}
					else {
						for(b in currCalendar){
							// Get the event details
							var evtDateDate =currCalendar[b].getStartDate();
							var thisEvent = currCalendar[b];
							var evtType = currCalendar[b].getEventType();
							var evtDay = evtDateDate.getDate();								
							var chkDay = chkDate.getDate();
							if(exists(evtType,arrExclEvents) && evtDay==chkDay){
								isWorkingDate=false;
								break;
							}	
						}
					}
				}
				else logDebug("Error getting event series = " + currCalendarResult.getErrorMessage());
			}
		}
		if(isWorkingDate){
			return true;
		}
		else{
			return false;
		}
		 
	}catch (err) {
		logDebug("A JavaScript Error occurred: isWorkingDay_Calendar: " + err.message);
		logDebug(err.stack)
	};
}