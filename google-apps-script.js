function toObjects(arr){
  let [keys,...rows] = arr;
  return rows.map(row => Object.fromEntries(keys.map((k, i) => [k, row[i]])));
}

function getScores(){
 let ss = SpreadsheetApp.getActiveSpreadsheet()
 let sheet = ss.getSheetByName('scoreboard');
 let [col, row] = [sheet.getLastColumn(), sheet.getLastRow()];
 let values = sheet.getRange(1,1,row,col).getValues();
 
 return toObjects(values);
}

function setScore(username='a', score=2, log='[]'){
 let ss = SpreadsheetApp.getActiveSpreadsheet()
 let sheet = ss.getSheetByName('scoreboard');
 let [col, row] = [sheet.getLastColumn(), sheet.getLastRow()];
 let range = sheet.getRange(row+1,1,1,col);
 range.setValues([[username,score,log]])
}

function doGet(e) {
  const data = getScores();
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const { username, score, log } = data;
    console.log('Received data:', data);
    setScore(username, score, log || '[]');
    const result = getScores();
    return ContentService
      .createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ error: err.message }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
  }
}

function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}
