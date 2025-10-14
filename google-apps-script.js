function toObjects(arr) {
  let [keys, ...rows] = arr;
  return rows.map((row) => Object.fromEntries(keys.map((k, i) => [k, row[i]])));
}

function getScores() {
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("scoreboard");
  let [col, row] = [sheet.getLastColumn(), sheet.getLastRow()];
  let values = sheet.getRange(1, 1, row, col).getValues();

  return toObjects(values);
}

function setScore(username = "a", score = 2, log = "[]") {
  let ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("scoreboard");
  let [col, row] = [sheet.getLastColumn(), sheet.getLastRow()];
  let range = sheet.getRange(row + 1, 1, 1, col);
  range.setValues([[username, score, log]]);
}

function doGet(e) {
  const data = getScores();
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doPost(e) {
  try {
    const { username, score, log = {} } = JSON.parse(e.postData.contents);
    setScore(username, score, log);
    const data = getScores();
    return "ok";
  } catch (err) {
    return "ok";
  }
}
