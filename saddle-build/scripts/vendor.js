// ينسخ مكتبة jsPDF جوه التطبيق عشان يشتغل أوفلاين بالكامل
const fs = require('fs');
fs.copyFileSync('node_modules/jspdf/dist/jspdf.umd.min.js', 'www/jspdf.umd.min.js');
console.log('jsPDF copied to www/');
