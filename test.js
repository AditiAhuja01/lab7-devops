const fs = require('fs');

if (fs.existsSync('dist/index.html')) {
    console.log('Test passed');
} else {
    console.log('Test failed');
    process.exit(1);
}