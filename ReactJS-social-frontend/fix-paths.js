const fs = require('fs');
const path = './dist/index.html';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/\/assets\//g, '/app/assets/');
fs.writeFileSync(path, content);
console.log('Paths fixed');
