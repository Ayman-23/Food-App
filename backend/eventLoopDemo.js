// eventLoopDemo.js

const fs = require('fs');

console.log('1️⃣ Start of program');

// Timer callback
setTimeout(() => {
  console.log('6️⃣ setTimeout callback');
}, 1000);

// Immediate callback
setImmediate(() => {
  console.log('5️⃣ setImmediate callback');
});

// Promise (microtask)
Promise.resolve().then(() => {
  console.log('4️⃣ Promise then callback');
});

// process.nextTick (highest priority)
process.nextTick(() => {
  console.log('3️⃣ process.nextTick callback');
});

// Async I/O operation (simulating DB/file read)
fs.readFile(__filename, () => {
  console.log('7️⃣ File read callback');
});

console.log('2️⃣ End of program');
