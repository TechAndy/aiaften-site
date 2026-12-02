/**
 * AI:Aften – lagre e-post etter samtykke.
 * Stemmer går ikke hit. De ligger på ntfy.
 *
 * Distribuer: Distribuer > Ny distribusjon > Web-app
 * Kjør som: meg
 * Hvem har tilgang: Alle
 * Lim nettadressen inn i assets/poll-config.js som epostUrl.
 */
function doGet(e) {
  var params = e && e.parameter ? e.parameter : {};
  return respond_(handle_(params), params.callback);
}

function doPost(e) {
  var data = {};
  try {
    data = JSON.parse(e && e.postData && e.postData.contents ? e.postData.contents : "{}");
  } catch (err) {
    data = {};
  }
  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (key) {
      if (data[key] == null || data[key] === "") data[key] = e.parameter[key];
    });
  }
  return respond_(handle_(data), null);
}

function respond_(obj, callback) {
  var body = JSON.stringify(obj);
  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]{0,48}$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + body + ")")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(body)
    .setMimeType(ContentService.MimeType.JSON);
}

function handle_(data) {
  var email = String(data.epost || data.email || "").trim().toLowerCase();
  var consent = data.samtykke === true || data.samtykke === "true" || data.samtykke === "ja";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "epost" };
  if (!consent) return { ok: false, error: "samtykke" };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = sheet_();
    var rows = sheet.getDataRange().getValues();
    var found = -1;
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][1] || "").toLowerCase() === email) found = i + 1;
    }
    var now = new Date();
    if (found > 0) {
      sheet.getRange(found, 1, 1, 4).setValues([[now, email, "ja", data.kilde || "aiaften"]]);
    } else {
      sheet.appendRow([now, email, "ja", data.kilde || "aiaften"]);
    }
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty("SPREADSHEET_ID");
  var ss = null;
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create("AI:Aften e-post 3.12.2026");
    props.setProperty("SPREADSHEET_ID", ss.getId());
  }
  var sheet = ss.getSheetByName("E-post");
  if (!sheet) sheet = ss.insertSheet("E-post");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["tidspunkt", "epost", "samtykke", "kilde"]);
    sheet.getRange(1, 1, 1, 4).setFontWeight("bold");
  }
  return sheet;
}
