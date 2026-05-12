const fs = require('node:fs');

fs.readFile('a.txt', 'utf8', (err, content) => {
    if (err) {
    console.error(err);
    return;
  }
    console.log('a', content.length);
});

fs.readFile('b.txt', 'utf8', (err, content) => {
    if (err) {
    console.error(err);
    return;
  } 
    console.log('b', content.length);
});    

fs.readFile('c.txt', 'utf8', (err, content) => {
    if (err) {
    console.error(err);
    return;
  }
    console.log('c', content.length);
});

fs.readFile('missing.txt', 'utf8', (err, content) => {
    if (err) {
        console.error('Error missing.txt: הקובץ לא נמצא!'); 
        return;
    } else {
        console.log('missing length:', content.length);
    }
    checkFinished();
});