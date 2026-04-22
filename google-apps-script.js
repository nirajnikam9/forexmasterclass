// ============================================================
// GOOGLE APPS SCRIPT — Forex Webinar Registration Handler
// ------------------------------------------------------------
// HOW TO DEPLOY:
// 1. Go to https://script.google.com
// 2. Click "New Project"
// 3. Delete all existing code and paste THIS entire file
// 4. Click "Save" (Ctrl+S), name it "Forex Webinar Registrations"
// 5. Click "Deploy" → "New Deployment"
// 6. Type: "Web app"
// 7. Execute as: "Me"
// 8. Who has access: "Anyone"
// 9. Click "Deploy" → Copy the Web App URL
// 10. Paste that URL into index.html where it says PASTE_YOUR_SCRIPT_URL_HERE
// ============================================================

// ── CONFIG: Replace with your Google Sheet ID ──
// Create a new Google Sheet in your Drive folder:
// https://drive.google.com/drive/folders/1erAkWaNlfQS1JEpt9bhRluJn6aCpYF9s
// Then copy the Sheet ID from the URL:
// https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
const SHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Registrations';

function doPost(e) {
  try {
    // Parse incoming JSON data
    const data = JSON.parse(e.postData.contents);

    // Open the Google Sheet
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME)
                  || SpreadsheetApp.openById(SHEET_ID).getActiveSheet();

    // Add header row if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Email',
        'Mobile',
        'Occupation',
        'Registered At'
      ]);

      // Style the header row
      const headerRange = sheet.getRange(1, 1, 1, 6);
      headerRange.setBackground('#f5c842');
      headerRange.setFontWeight('bold');
      headerRange.setFontColor('#0a0e1a');
    }

    // Append the new registration row
    sheet.appendRow([
      new Date().toISOString(),
      data.fullName   || '',
      data.email      || '',
      data.mobile     || '',
      data.occupation || '',
      data.registeredAt || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    ]);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Registration saved!' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (health check)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Forex Webinar Registration API is running.' }))
    .setMimeType(ContentService.MimeType.JSON);
}
