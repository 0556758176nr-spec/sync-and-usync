
const startTime = Date.now();

const content = fs.readFileSync('a.txt', 'utf8');
console.log('a', content.length);

const content = fs.readFileSync('b.txt', 'utf8');
console.log('b', content.length);

const content = fs.readFileSync('c.txt', 'utf8');
console.log('c', content.length);

const endTime = Date.now();
const duration = endTime - startTime;

console.log(`Total time: ${duration}ms`);