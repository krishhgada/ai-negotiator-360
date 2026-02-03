const fs = require('fs');

const filePath = 'vite.config.ts';
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace('port: 3000,', 'port: 3001,');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully changed port to 3001');
