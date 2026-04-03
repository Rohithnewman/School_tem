const fs = require('fs');
const path = require('path');

const variantsDir = path.join(__dirname, '..', 'src', 'pages');

function traverseAndRefactor(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverseAndRefactor(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      // Don't touch the wrapper components, only variants
      if (fullPath.includes('variants')) {
        let content = fs.readFileSync(fullPath, 'utf8');
        // Replace the <nav> element and everything inside it
        const navRegex = /<nav[^>]*>[\s\S]*?<\/nav>/g;
        if (navRegex.test(content)) {
           content = content.replace(navRegex, '');
           fs.writeFileSync(fullPath, content, 'utf8');
           console.log('Refactored: ' + fullPath);
        }
      }
    }
  }
}

traverseAndRefactor(variantsDir);
console.log('Refactoring complete.');
