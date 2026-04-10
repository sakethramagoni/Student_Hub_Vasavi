// ==========================================
// PASTE THIS CODE INTO GOOGLE APPS SCRIPT
// ==========================================
// 1. Go to your Google Sheet (where responses are stored).
// 2. Click "Extensions" > "Apps Script".
// 3. Delete any code there and paste this code.
// 4. Update the 'SERVER_URL' variable below with your actual server URL (e.g., ngrok URL + /api/webhook/register).
// 5. Save the project (File > Save).
// 6. Run the 'setupTrigger' function once:
//    - Select 'setupTrigger' from the dropdown menu (top).
//    - Click 'Run'.
//    - Grant permissions when asked.
// ==========================================

// *** PERMANENT URL — No more ngrok! ***
var SERVER_URL = "https://students-hub-server.onrender.com/api/webhook/register";

function onFormSubmit(e) {
    if (!e) {
        Logger.log("No event object found. Run this by submitting a form.");
        return;
    }

    var responses = e.namedValues;
    var sheet = e.range ? e.range.getSheet() : null;

    // Map Google Form fields to your Database JSON keys
    // Ensure these keys match EXACTLY what your Form asks
    var payload = {
        "fullname": responses["Full Name"] ? responses["Full Name"][0] : "",
        "collegeId": responses["College ID (Roll Number)"] ? responses["College ID (Roll Number)"][0] : "",
        "email": responses["Email Address"] ? responses["Email Address"][0] : "",
        "branch": responses["Branch"] ? responses["Branch"][0] : "",
        "mobile": responses["Mobile Number"] ? responses["Mobile Number"][0] : "",
        "github": responses["GitHub Profile URL"] ? responses["GitHub Profile URL"][0] : "-",
        "linkedin": responses["LinkedIn Profile URL"] ? responses["LinkedIn Profile URL"][0] : "-",
        "skill": responses["Primary Skill"] ? responses["Primary Skill"][0] : "",
        "password": responses["Password"] ? responses["Password"][0] : "",
        // Confirm password isn't needed for API, we can just duplicate password
    };

    var options = {
        'method': 'post',
        'contentType': 'application/json',
        'payload': JSON.stringify(payload)
    };

    try {
        var response = UrlFetchApp.fetch(SERVER_URL, options);
        Logger.log("Response: " + response.getContentText());
    } catch (error) {
        Logger.log("Error sending webhook: " + error.toString());
    }

    // Obfuscate the password in the Google Sheet so the admin cannot see it
    if (sheet) {
        var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
        var passwordColIndex = headers.indexOf("Password") + 1; // 1-based index

        if (passwordColIndex > 0) {
            var row = e.range.getRow();
            sheet.getRange(row, passwordColIndex).setValue("********"); // Overwrite the cell
        }
    }
}

function setupTrigger() {
    var sheet = SpreadsheetApp.getActive();
    ScriptApp.newTrigger("onFormSubmit")
        .forSpreadsheet(sheet)
        .onFormSubmit()
        .create();
    Logger.log("Trigger set up successfully!");
}
