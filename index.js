const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse CSV
const csvPath = path.join(__dirname, 'Table_Input.csv');
const lines = fs.readFileSync(csvPath, 'utf8').trim().split('\n');
const tableData = {};
lines.slice(1).forEach(line => {
  const [index, value] = line.split(',');
  tableData[index.trim()] = parseFloat(value.trim());
});

// Table 2 computed values
const alpha = tableData['A5'] + tableData['A20'];
const beta = tableData['A15'] / tableData['A7'];
const charlie = tableData['A13'] * tableData['A12'];

app.get('/', (req, res) => {
  const rows = Object.entries(tableData).map(([index, value]) =>
    `<tr><td>${index}</td><td>${value}</td></tr>`
  ).join('');

  res.send(`<!DOCTYPE html>
<html>
<head>
  <title>Table Output</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 700px; margin: 40px auto; padding: 0 20px; }
    h2 { margin-top: 40px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    th, td { border: 1px solid #333; padding: 10px; text-align: center; }
    th { background-color: #f2f2f2; font-weight: bold; }
  </style>
</head>
<body>
  <h2>Table 1</h2>
  <table>
    <tr><th>Index #</th><th>Value</th></tr>
    ${rows}
  </table>

  <h2>Table 2</h2>
  <table>
    <tr><th>Category</th><th>Value</th></tr>
    <tr><td>Alpha</td><td>${alpha}</td></tr>
    <tr><td>Beta</td><td>${beta}</td></tr>
    <tr><td>Charlie</td><td>${charlie}</td></tr>
  </table>
</body>
</html>`);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
