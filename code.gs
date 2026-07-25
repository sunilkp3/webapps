const SPREADSHEET_ID = "https://docs.google.com/spreadsheets/d/1TwStHbF7KCiZ3pHpTZTuzqmo5BZqlWp38iA7sjBX_Ts/edit?gid=0#gid=0";
const SHEET_NAME = "Appointments";

function doPost(e) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);  // explicit file
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp",
      "Patient Name",
      "Phone",
      "Email",
      "Service",
      "Date",
      "Time",
      "Notes",
      "Status"
    ]);
  }

  let data = {};
  try {
    data = e.postData && e.postData.contents
      ? JSON.parse(e.postData.contents)
      : {};
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: "Invalid JSON" })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  const timestamp = new Date();
  const row = [
    timestamp,
    data.patientName || "",
    data.phone || "",
    data.email || "",
    data.service || "",
    data.date || "",
    data.time || "",
    data.notes || "",
    "Pending"
  ];

  sheet.appendRow(row);

  if (data.email) {
    MailApp.sendEmail({
      to: data.email,
      subject: "Appointment Confirmation",
      htmlBody: `
        <div style="font-family:Arial,sans-serif">
          <h2>Appointment Confirmed</h2>
          <p>Hi ${data.patientName || "Patient"},</p>
          <p>Your appointment has been received.</p>
          <ul>
            <li><b>Service:</b> ${data.service || ""}</li>
            <li><b>Date:</b> ${data.date || ""}</li>
            <li><b>Time:</b> ${data.time || ""}</li>
          </ul>
          <p>We will contact you soon for final confirmation.</p>
        </div>
      `
    });
  }

  return ContentService.createTextOutput(
    JSON.stringify({ success: true })
  ).setMimeType(ContentService.MimeType.JSON);
}