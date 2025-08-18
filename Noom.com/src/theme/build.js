const fs = require('fs-extra');
const sass = require('node-sass');
const path = require('path');

// Ensure assets directory exists
const assetsDir = path.join(__dirname, 'assets');
const cssDir = path.join(assetsDir, 'css');
const jsDir = path.join(assetsDir, 'js');

// Create directories if they don't exist
fs.ensureDirSync(cssDir);
fs.ensureDirSync(jsDir);

// Compile SCSS
const result = sass.renderSync({
  file: path.join(__dirname, 'styles', 'main.scss'),
  outputStyle: 'compressed',
  includePaths: [
    path.join(__dirname, 'styles'),
    path.join(__dirname, 'node_modules')
  ]
});

// Write compiled CSS
fs.writeFileSync(path.join(cssDir, 'styles.css'), result.css);

// Copy JS files
fs.copySync(
  path.join(__dirname, 'src', 'js', 'main.js'),
  path.join(jsDir, 'main.js')
);

console.log('Build completed successfully!');
